/**
 * Ruch i jego wykresy (SVG, bez three.js; fizyka kl. VIII, lekcja „Prędkość, droga, czas i przyspieszenie”).
 *
 * Pojazd (albo dwa – na osobnych pasach) jedzie po prostej i co 1 s (w trybie „srednia” co 0,5 h) zostawia na drodze
 * ślad z podpisem czasu. Pod drogą rysują się na żywo dwa wykresy: drogi od czasu s(t) i prędkości od czasu v(t);
 * kropki na wykresach to te same chwile co ślady na drodze. Ruch jest liczony wzorami (s = v₀t + at²/2 w każdym
 * etapie), nie wpisany na sztywno, a skala drogi i osi wykresów jest stała przez cały przebieg (widać kształt linii).
 *
 * Tryby (`ruch`):
 *   "jednostajny"   – stała prędkość `v` (m/s); `v2` > 0 dodaje drugi pojazd na drugim pasie (porównanie),
 *   "przyspieszony" – start z prędkością `vp` (domyślnie 0) i stałe przyspieszenie `a`,
 *   "opozniony"     – hamowanie od `vh` (domyślnie 12 m/s) z opóźnieniem `a` do zatrzymania, potem postój 1 s,
 *   "etapy"         – kolejne etapy ruchu jednostajnego `etapy: [[czas, prędkość], …]` (np. jazda i postój),
 *   "srednia"       – pułapka prędkości średniej: 10 km pod górę z prędkością 10 km/h, potem 10 km z górki z prędkością
 *                     `vd` (km/h); jednostki km, h, km/h.
 *
 * Elementy (id → YAML `parts`): "pojazd", "pojazd-2" (gdy jest drugi), "slady", "wykres-s", "wykres-v", "rachunek".
 *
 * Stan (`params` / `state` / `controls`):
 *   ruch     ("jednostajny"),
 *   v (1.5), v2 (0)       – prędkości w ruchu jednostajnym, m/s,
 *   a (2)                 – przyspieszenie (w „opozniony”: wartość opóźnienia), m/s²,
 *   vp (0)                – prędkość początkowa w ruchu przyspieszonym, m/s,
 *   vh (12)               – prędkość, od której pojazd hamuje (tryb „opozniony”), m/s,
 *   vd (20)               – prędkość z górki w trybie „srednia”, km/h,
 *   etapy ([[3, 10], [3, 0]]) – etapy w trybie „etapy”: [czas w s, prędkość w m/s],
 *   czas (5)              – długość przebiegu, s (w „opozniony” co najmniej do zatrzymania),
 *   do (0)                – zatrzymaj przebieg w tej chwili (0 = do końca); osie i droga zostają w skali całości,
 *   smax (0), vmax (0)    – najmniejszy zakres drogi (pas i oś s) i osi v – stała skala między krokami (0 = dobierana),
 *   n1 ("auto"), n2 ("auto 2") – nazwy pojazdów na pasach,
 *   odstepy (false)       – podpisy drogi przebytej w każdej kolejnej sekundzie (między śladami),
 *   przyrost ("brak")     – "s" | "v" | "brak": schodki „co sekundę +…” na wykresie s(t) albo v(t),
 *   rachunek              – "s" (s = v · t) | "kmh" (m/s · 3,6) | "a" (a = Δv : t) | "sr" (v_śr = s : t) | "brak";
 *                           domyślnie według trybu,
 *   pulapka (false)       – w trybie „srednia”: porównanie ze (złą) średnią arytmetyczną prędkości,
 *   graj (false)          – przebieg rusza sam przy wejściu w krok.
 */
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { F, FONT, clamp } from "./svg-wspolne";
import { Guzik, Indeks, STYL_GUZIKOW, Wykres, ladnaOs, liczbaPl, napisStartu, useSim, useStage, type Seria } from "./wozek-sily-wspolne";

type Ruch = "jednostajny" | "przyspieszony" | "opozniony" | "etapy" | "srednia";

/** etap ruchu: od chwili t0 do t1, na starcie etapu droga s0 i prędkość v0, stałe przyspieszenie a */
interface Etap {
  t0: number;
  t1: number;
  s0: number;
  v0: number;
  a: number;
}

interface Pojazd {
  id: "pojazd" | "pojazd-2";
  nazwa: string;
  kolor: string;
  et: Etap[];
}

/** kolory: pierwszy pojazd błękitny (jak prędkość w scenie wózka), drugi żółty; przyrosty i średnia – akcent */
const KOL = { p1: F.cold, p2: F.light, wynik: F.accent } as const;

function zbuduj(lista: { dt: number; v0: number; a: number }[]): Etap[] {
  const out: Etap[] = [];
  let t = 0;
  let s = 0;
  for (const e of lista) {
    if (!(e.dt > 0)) continue;
    out.push({ t0: t, t1: t + e.dt, s0: s, v0: e.v0, a: e.a });
    s += e.v0 * e.dt + (e.a * e.dt * e.dt) / 2;
    t += e.dt;
  }
  if (out.length === 0) out.push({ t0: 0, t1: 1, s0: 0, v0: 0, a: 0 });
  return out;
}

/**
 * Droga i prędkość w chwili t. Na granicy etapów liczy się etap, który się właśnie kończy (przebieg zatrzymany
 * na szczycie podjazdu ma jeszcze prędkość podjazdu); następny zaczyna się tuż po granicy.
 */
function chwila(et: Etap[], t: number): { s: number; v: number } {
  let e = et[0]!;
  for (const x of et) if (t > x.t0 + 1e-9) e = x;
  const tt = clamp(t, e.t0, e.t1) - e.t0;
  return { s: e.s0 + e.v0 * tt + (e.a * tt * tt) / 2, v: e.v0 + e.a * tt };
}

const koniec = (et: Etap[]) => et[et.length - 1]!.t1;

/** próbki wykresu od 0 do t (z granicami etapów, żeby załamania były ostre) */
function probki(et: Etap[], t: number, co: (q: { s: number; v: number }) => number) {
  const ts: number[] = [];
  const n = 60;
  for (let i = 0; i <= n; i++) ts.push((t * i) / n);
  for (const e of et) {
    if (e.t0 > 0 && e.t0 + 1e-6 < t) ts.push(e.t0, e.t0 + 2e-6);
  }
  ts.sort((x, y) => x - y);
  return ts.map((x) => ({ t: x, y: co(chwila(et, x)) }));
}

const prawie = (x: number, d = 1) => Math.abs(x - Math.round(x * 10 ** d) / 10 ** d) < 1e-6;

function Auto({ x, y, kolor }: { x: number; y: number; kolor: string }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d="M-27,-15 L-22,-23 L-11,-23 L-6,-15" fill={F.ink} stroke={kolor} strokeWidth={2} strokeLinejoin="round" />
      <rect x={-34} y={-16} width={34} height={11} rx={4} fill={F.ink} stroke={kolor} strokeWidth={2} />
      <circle cx={-26} cy={-4} r={3.6} fill={F.ink} stroke={kolor} strokeWidth={1.8} />
      <circle cx={-8} cy={-4} r={3.6} fill={F.ink} stroke={kolor} strokeWidth={1.8} />
    </g>
  );
}

function Tekst({ x, y, children, color = F.text, size = 14.5, bold, anchor = "start" }: { x: number; y: number; children: React.ReactNode; color?: string; size?: number; bold?: boolean; anchor?: "start" | "middle" | "end" }) {
  return (
    <text x={x} y={y} textAnchor={anchor} fontSize={size} fontWeight={bold ? 650 : 500} fill={color} fontFamily={FONT} style={{ fontVariantNumeric: "tabular-nums" }}>
      {children}
    </text>
  );
}

export default function RuchWykresy() {
  const scene = useScene();
  const motion = scene.motion > 0;
  const { ref, W, H } = useStage(300, 330, 760);

  const ruchRaw = String(useSceneValue("ruch", "jednostajny"));
  const ruch: Ruch = (["jednostajny", "przyspieszony", "opozniony", "etapy", "srednia"] as const).find((r) => r === ruchRaw) ?? "jednostajny";
  const km = ruch === "srednia";
  const v = Math.max(0, Number(useSceneValue("v", 1.5)) || 0);
  const v2 = Math.max(0, Number(useSceneValue("v2", 0)) || 0);
  const a = Math.max(0, Number(useSceneValue("a", 2)) || 0);
  const vpRaw = Math.max(0, Number(useSceneValue("vp", 0)) || 0);
  const vh = Math.max(0, Number(useSceneValue("vh", 12)) || 0);
  const vp = ruch === "opozniony" ? vh : vpRaw; // prędkość na starcie przebiegu
  const vd = clamp(Number(useSceneValue("vd", 20)) || 20, 1, 200);
  const etapyRaw = useSceneValue<unknown>("etapy", [
    [3, 10],
    [3, 0],
  ]);
  const czas = clamp(Number(useSceneValue("czas", 5)) || 5, 1, 30);
  const n1 = String(useSceneValue("n1", km ? "rower" : "auto"));
  const n2 = String(useSceneValue("n2", "auto 2"));
  const odstepyOn = !!useSceneValue("odstepy", false);
  const przyrost = String(useSceneValue("przyrost", "brak"));
  const domRach = ruch === "jednostajny" ? "s" : ruch === "srednia" || ruch === "etapy" ? "sr" : "a";
  const rachunek = String(useSceneValue("rachunek", domRach));
  const pulapka = km && !!useSceneValue("pulapka", false);
  const graj = !!useSceneValue("graj", false);
  const doT = Math.max(0, Number(useSceneValue("do", 0)) || 0);
  const smax = Math.max(0, Number(useSceneValue("smax", 0)) || 0);
  const vmaxMin = Math.max(0, Number(useSceneValue("vmax", 0)) || 0);

  /* ── przebiegi ── */
  const pojazdy: Pojazd[] = [];
  let tStop = 0;
  if (ruch === "jednostajny") {
    pojazdy.push({ id: "pojazd", nazwa: n1, kolor: KOL.p1, et: zbuduj([{ dt: czas, v0: v, a: 0 }]) });
    if (v2 > 0) pojazdy.push({ id: "pojazd-2", nazwa: n2, kolor: KOL.p2, et: zbuduj([{ dt: czas, v0: v2, a: 0 }]) });
  } else if (ruch === "przyspieszony") {
    pojazdy.push({ id: "pojazd", nazwa: n1, kolor: KOL.p1, et: zbuduj([{ dt: czas, v0: vp, a }]) });
  } else if (ruch === "opozniony") {
    tStop = a > 0 ? vp / a : czas;
    const T = Math.max(czas, Math.ceil(tStop - 1e-9) + 1);
    pojazdy.push({ id: "pojazd", nazwa: n1, kolor: KOL.p1, et: zbuduj([{ dt: tStop, v0: vp, a: -a }, { dt: T - tStop, v0: 0, a: 0 }]) });
  } else if (ruch === "etapy") {
    const lista = Array.isArray(etapyRaw) ? etapyRaw : [];
    const et = zbuduj(
      lista.map((e) => {
        const [dt, vv] = Array.isArray(e) ? e : [0, 0];
        return { dt: Math.max(0, Number(dt) || 0), v0: Math.max(0, Number(vv) || 0), a: 0 };
      }),
    );
    pojazdy.push({ id: "pojazd", nazwa: n1, kolor: KOL.p1, et });
  } else {
    pojazdy.push({ id: "pojazd", nazwa: n1, kolor: KOL.p1, et: zbuduj([{ dt: 1, v0: 10, a: 0 }, { dt: 10 / vd, v0: vd, a: 0 }]) });
  }
  const Tcaly = Math.max(...pojazdy.map((p) => koniec(p.et)));
  const T = doT > 0 ? Math.min(doT, Tcaly) : Tcaly; // gdzie przebieg staje
  const co = km ? 0.5 : 1; // ślad co tyle jednostek czasu
  const uS = km ? "km" : "m";
  const uT = km ? "h" : "s";
  const uV = km ? "km/h" : "m/s";

  const sim = useSim<{ t: number }>({
    key: `${scene.step}|${ruch}|${v}|${v2}|${a}|${vp}|${vd}|${czas}|${doT}|${JSON.stringify(etapyRaw)}`,
    init: () => ({ t: 0 }),
    step: (s, dt) => {
      s.t = Math.min(T, s.t + dt);
    },
    done: (s) => s.t >= T - 1e-9,
    autoplay: graj,
    motion,
    rate: km ? 0.4 : 1,
    hmax: 1 / 30,
  });
  const t = sim.s.t;

  /* ── układ ── */
  const lanes = pojazdy.length;
  const odstepy = odstepyOn && lanes === 1 && !km;
  const laneH = odstepy || km ? 78 : lanes > 1 ? 68 : 62;
  const top0 = 52;
  const lanesEnd = top0 + lanes * laneH;
  const dwaWiersze = pulapka;
  const rachH = rachunek === "brak" ? 0 : dwaWiersze ? 44 : 26;
  const gY = lanesEnd + rachH + 2;
  const gH = Math.max(110, H - gY - 2);
  const xL = 52;
  const xR = W - 18;
  const Dmax = Math.max(1e-6, smax, ...pojazdy.map((p) => chwila(p.et, koniec(p.et)).s));
  const pxu = (xR - xL) / Dmax;
  const narrow = W < 440;

  // osie wykresów: stałe przez cały przebieg
  let vMax = 0;
  for (const p of pojazdy) for (const e of p.et) vMax = Math.max(vMax, e.v0, e.v0 + e.a * (e.t1 - e.t0));
  if (pulapka) vMax = Math.max(vMax, (10 + vd) / 2);
  const osS = ladnaOs(Dmax);
  const osV = ladnaOs(Math.max(vMax, vmaxMin, km ? 1 : 0.5));
  const tStep = km ? 0.5 : Tcaly > 12 ? 2 : 1;
  const tMax = Math.ceil(Tcaly / tStep - 1e-9) * tStep;

  const fmtT = (x: number) => liczbaPl(Math.round(x * 100) / 100, 2);
  const marki = (p: Pojazd) => {
    const out: { t: number; s: number; v: number }[] = [];
    for (let k = 0; k * co <= t + 1e-9; k++) {
      const q = chwila(p.et, k * co);
      out.push({ t: k * co, ...q });
    }
    return out;
  };

  /* ── wykresy ── */
  const gap = 12;
  const gW = (W - 16 - gap) / 2;
  const serieS: Seria[] = pojazdy.map((p, i) => ({
    pts: probki(p.et, t, (q) => q.s),
    color: p.kolor,
    dash: i ? "7 4" : undefined,
    glowka: true,
    kropki: marki(p).map((m) => ({ t: m.t, y: m.s })),
  }));
  const serieV: Seria[] = pojazdy.map((p, i) => ({
    pts: probki(p.et, t, (q) => q.v),
    color: p.kolor,
    dash: i ? "7 4" : undefined,
    glowka: true,
    kropki: marki(p).map((m) => ({ t: m.t, y: m.v })),
  }));

  const p1 = pojazdy[0]!;
  const teraz = chwila(p1.et, t);
  const schodki = (rodzaj: "s" | "v") => ({ px, py }: { px: (t: number) => number; py: (v: number) => number }) => {
    if (przyrost !== rodzaj) return null;
    const out: React.ReactNode[] = [];
    for (let k = 1; k * co <= t + 1e-9; k++) {
      const q0 = chwila(p1.et, (k - 1) * co);
      const q1 = chwila(p1.et, k * co);
      const y0 = rodzaj === "s" ? q0.s : q0.v;
      const y1 = rodzaj === "s" ? q1.s : q1.v;
      const X0 = px((k - 1) * co);
      const X1 = px(k * co);
      const Y0 = py(y0);
      const Y1 = py(y1);
      const d = y1 - y0;
      out.push(
        <g key={k}>
          <path d={`M${X0},${Y0} H${X1} V${Y1}`} fill="none" stroke={KOL.wynik} strokeWidth={1.8} strokeDasharray="4 3" />
          {Math.abs(Y1 - Y0) >= 14 && X1 - X0 >= 22 && (
            <text x={X1 + 3} y={(Y0 + Y1) / 2 + 4.5} fontSize={13} fontWeight={650} fill={KOL.wynik} fontFamily={FONT}>
              {d >= 0 ? "+" : "−"}
              {liczbaPl(Math.abs(d), 1)}
            </text>
          )}
        </g>,
      );
    }
    return <>{out}</>;
  };
  const srednie = (rodzaj: "s" | "v") => ({ px, py }: { px: (t: number) => number; py: (v: number) => number }) => {
    if (rachunek !== "sr" || t < 0.05) return null;
    const vs = teraz.s / t;
    if (rodzaj === "s")
      return <line x1={px(0)} y1={py(0)} x2={px(t)} y2={py(teraz.s)} stroke={KOL.wynik} strokeWidth={2} strokeDasharray="6 4" />;
    return (
      <>
        {pulapka && sim.done && <line x1={px(0)} x2={px(tMax)} y1={py((10 + vd) / 2)} y2={py((10 + vd) / 2)} stroke={F.plus} strokeWidth={1.8} strokeDasharray="2 4" />}
        <line x1={px(0)} x2={px(t)} y1={py(vs)} y2={py(vs)} stroke={KOL.wynik} strokeWidth={2} strokeDasharray="6 4" />
      </>
    );
  };

  /* ── rachunek ── */
  const kAkt = Math.floor(t / co + 1e-9) * co; // ostatni ślad
  let l1: React.ReactNode = null;
  let l2: React.ReactNode = null;
  if (rachunek === "s") {
    const q = chwila(p1.et, kAkt);
    l1 = (
      <>
        {narrow ? "" : `po ${liczbaPl(kAkt)} ${uT}: `}s = v · t = {liczbaPl(q.v, 2)} {uV} · {liczbaPl(kAkt)} {uT} = {liczbaPl(q.s, 2)} {uS}
      </>
    );
  } else if (rachunek === "kmh") {
    l1 = (
      <>
        {liczbaPl(teraz.v, 2)} m/s · 3,6 = {liczbaPl(teraz.v * 3.6, 1)} km/h
      </>
    );
  } else if (rachunek === "a") {
    const tk = ruch === "opozniony" ? Math.min(kAkt, tStop) : kAkt;
    if (tk < 1e-9) {
      l1 =
        ruch === "opozniony" ? (
          <>
            opóźnienie {liczbaPl(a, 2)} m/s²: co sekundę prędkość maleje o {liczbaPl(a, 2)} m/s
          </>
        ) : (
          <>
            a = {liczbaPl(a, 2)} m/s²: co sekundę prędkość rośnie o {liczbaPl(a, 2)} m/s
          </>
        );
    } else {
      const dv = chwila(p1.et, tk).v - vp;
      l1 = (
        <>
          a = Δv : t = {liczbaPl(dv, 2)} m/s : {liczbaPl(tk, 2)} s = {liczbaPl(dv / tk, 2)} m/s²
        </>
      );
    }
  } else if (rachunek === "sr") {
    const tk = sim.done ? T : kAkt;
    if (tk < 1e-9) {
      l1 = (
        <>
          <Indeks l="v" i="śr" /> = s : t – całą drogę dzielimy przez cały czas
        </>
      );
    } else {
      const sk = chwila(p1.et, tk).s;
      const vs = sk / tk;
      l1 = (
        <>
          <Indeks l="v" i="śr" /> = {liczbaPl(sk, 2)} {uS} : {fmtT(tk)} {uT} {prawie(vs) ? "=" : "≈"} {liczbaPl(vs, 1)} {uV}
        </>
      );
    }
    if (pulapka && sim.done) {
      const am = (10 + vd) / 2;
      l2 = (
        <>
          a nie (10 + {liczbaPl(vd)}) : 2 = {liczbaPl(am, 1)} {uV}
        </>
      );
    }
  }

  const btn = napisStartu(sim, t > 0);
  const vSlowo = (q: { v: number }) => (km ? `v = ${liczbaPl(q.v, 1)} km/h` : `v = ${liczbaPl(q.v, 1)} m/s = ${liczbaPl(q.v * 3.6, 1)} km/h`);

  return (
    <SvgStage ref={ref} viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Pojazd na prostej drodze zostawia ślady w równych odstępach czasu, obok wykresy drogi i prędkości od czasu">
      <style>{STYL_GUZIKOW}</style>

      {/* pasy ruchu */}
      {pojazdy.map((p, i) => {
        const laneTop = top0 + i * laneH;
        const laneY = laneTop + 42;
        const q = chwila(p.et, t);
        const xNow = xL + q.s * pxu;
        const mk = marki(p);
        // podpisy czasu pod śladami: tylko gdy nie nachodzą na poprzedni podpis (ruszanie: pierwsze ślady są gęsto)
        let ostatni = -1e9;
        const podpisy = mk.map((m) => {
          const x = xL + m.s * pxu;
          const ok = x - ostatni >= (km ? 34 : 26);
          if (ok) ostatni = x;
          return ok;
        });
        return (
          <g key={p.id}>
            <Tekst x={14} y={laneTop + 12} color={p.kolor} size={13.5} bold>
              {p.nazwa} · {vSlowo(q)}
            </Tekst>
            {km && (
              <>
                <Tekst x={xL + 5 * pxu} y={laneY + 34} anchor="middle" size={13} color={F.muted}>
                  ↗ pod górę
                </Tekst>
                <Tekst x={xL + 15 * pxu} y={laneY + 34} anchor="middle" size={13} color={F.muted}>
                  z górki ↘
                </Tekst>
                <line x1={xL + 10 * pxu} x2={xL + 10 * pxu} y1={laneY + 4} y2={laneY + 36} stroke={F.muted} strokeWidth={1.2} strokeDasharray="3 3" />
              </>
            )}
            <line x1={10} x2={W - 10} y1={laneY} y2={laneY} stroke={F.metal} strokeWidth={2} opacity={0.7} />
            <line x1={xL} x2={xL} y1={laneY - 8} y2={laneY + 6} stroke={F.text} strokeWidth={2} />
            <SvgPart id={i === 0 ? "slady" : "slady-2"} anchor={i === 0 ? [clamp(xL + (mk[Math.min(1, mk.length - 1)]!.s * pxu), 30, W - 30), laneY + 34] : undefined}>
              {mk.map((m, j) => {
                const x = xL + m.s * pxu;
                const prev = j > 0 ? mk[j - 1]! : null;
                const odc = prev ? x - (xL + prev.s * pxu) : 0;
                return (
                  <g key={j}>
                    <circle cx={x} cy={laneY} r={3.6} fill={F.ink} stroke={p.kolor} strokeWidth={2} />
                    {podpisy[j] && (
                      <Tekst x={x} y={laneY + 17} anchor="middle" size={13} color={F.muted}>
                        {km ? `${liczbaPl(m.t)} h` : `${liczbaPl(m.t)} s`}
                      </Tekst>
                    )}
                    {odstepy && prev && odc >= 30 && (
                      <Tekst x={x - odc / 2} y={laneY + 33} anchor="middle" size={13} color={KOL.wynik} bold>
                        {liczbaPl(m.s - prev.s, 1)} {uS}
                      </Tekst>
                    )}
                  </g>
                );
              })}
            </SvgPart>
            <SvgPart id={p.id} anchor={[clamp(xNow - 17, 26, W - 26), laneY - 12]}>
              <rect x={xNow - 38} y={laneY - 26} width={42} height={28} fill="transparent" />
              <Auto x={xNow} y={laneY} kolor={p.kolor} />
            </SvgPart>
          </g>
        );
      })}

      {/* rachunek */}
      {rachunek !== "brak" && (l1 || l2) && (
        <SvgPart id="rachunek" anchor={[24, lanesEnd + 12]}>
          <Tekst x={W / 2} y={lanesEnd + 16} anchor="middle" size={narrow ? 14 : 15} color={KOL.wynik} bold>
            {l1}
          </Tekst>
          {l2 && (
            <Tekst x={W / 2} y={lanesEnd + 36} anchor="middle" size={narrow ? 14 : 15} color={F.plus}>
              {l2}
            </Tekst>
          )}
        </SvgPart>
      )}

      {/* wykresy */}
      <SvgPart id="wykres-s" anchor={[8 + gW - 18, gY + 14]}>
        <rect x={8} y={gY} width={gW} height={gH} fill="transparent" />
        <Wykres x={8} y={gY} w={gW} h={gH} tMax={tMax} tStep={tStep} yMax={osS.max} yStep={osS.step} yLabel={`s, ${uS}`} tLabel={`t, ${uT}`} serie={serieS}>
          {(m) => (
            <>
              {schodki("s")(m)}
              {srednie("s")(m)}
            </>
          )}
        </Wykres>
      </SvgPart>
      <SvgPart id="wykres-v" anchor={[8 + gW + gap + gW - 18, gY + 14]}>
        <rect x={8 + gW + gap} y={gY} width={gW} height={gH} fill="transparent" />
        <Wykres x={8 + gW + gap} y={gY} w={gW} h={gH} tMax={tMax} tStep={tStep} yMax={osV.max} yStep={osV.step} yLabel={`v, ${uV}`} tLabel={`t, ${uT}`} serie={serieV}>
          {(m) => (
            <>
              {schodki("v")(m)}
              {srednie("v")(m)}
            </>
          )}
        </Wykres>
      </SvgPart>

      {/* odczyt czasu i drogi */}
      <Tekst x={W - 12} y={24} anchor="end" color={F.muted}>
        t = {km ? fmtT(t) : liczbaPl(Math.round(t * 10) / 10, 1)} {uT}
      </Tekst>
      {lanes === 1 && (
        <Tekst x={W - 12} y={45} anchor="end" color={KOL.p1} bold>
          s = {liczbaPl(Math.round(teraz.s * 10) / 10, 1)} {uS}
        </Tekst>
      )}

      {motion && (
        <>
          <Guzik x={12} y={8} w={104} label={btn.label} icon={btn.icon} on={sim.toggle} />
          {t > 0 && <Guzik x={124} y={8} w={44} icon="reset" aria="od nowa" on={sim.reset} />}
        </>
      )}
    </SvgStage>
  );
}
