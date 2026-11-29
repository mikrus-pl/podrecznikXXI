/**
 * Mechanika oddechu (2D, SVG). Dwa widoki jednej sceny (`widok`):
 *  "klatka"    – klatka piersiowa od przodu: tchawica, oskrzela, płuca, żebra z mięśniami międzyżebrowymi
 *                i kopuła przepony; obok łańcuch przyczyn (mięśnie → objętość → ciśnienie → powietrze)
 *                z „barometrem” podłączonym do płuc. Płuca nie mają mięśni – rosną, bo rośnie klatka.
 *  "pecherzyk" – zbliżenie na pęcherzyk płucny oplatany naczyniem włosowatym: dyfuzja O₂ z pęcherzyka do krwi
 *                i CO₂ z krwi do pęcherzyka; obok skład powietrza wdychanego i wydychanego (liczby z lekcji).
 * Model spokojnego oddechu: 15 oddechów na minutę → oddech trwa 4 s (wdech 1,6 s, wydech 2,4 s), objętość
 * oddechowa 0,5 l. Ciśnienie w płucach względem ciśnienia na zewnątrz: Δp = −R · przepływ, R = 2 hPa·s/l,
 * więc w połowie wdechu ok. −1 hPa (ok. −1 cm H₂O), w połowie wydechu ok. +0,7 hPa, a na końcu wdechu
 * i wydechu 0 – ciśnienia są równe i powietrze przestaje płynąć.
 * Kolory: powietrze – błękitne, O₂ – czerwony, CO₂ – fioletowy (jak w `transport-we-krwi`), mięśnie – różowobrązowe.
 *
 * Elementy (id → YAML `parts`):
 *   widok "klatka":    "tchawica", "pluca", "pecherzyki", "zebra", "miesnie-miedzyzebrowe", "przepona", "barometr"
 *   widok "pecherzyk": "pecherzyk", "oskrzelik", "naczynie-wlosowate", "sciana", "dyfuzja-o2", "dyfuzja-co2", "sklad"
 * Stan (`controls` / `state` / `params`):
 *   widok ("klatka") – "klatka" | "pecherzyk",
 *   czas  (0)        – chwila oddechu w sekundach (0–4). Musi być suwakiem w `controls`: przycisk „Oddychaj”
 *                      w scenie przesuwa go sam (4 oddechy, potem stop; w trakcie – pauza, po pauzie – dalej).
 */
import { useId, type ReactElement } from "react";
import { SvgPart, SvgStage, seeded, useSceneValue } from "../kit";
import { B, FONT, clamp, mix } from "./svg-wspolne";
import {
  C_CO2,
  C_DEOX,
  C_KRWINKA_PUSTA,
  C_MIESIEN,
  C_O2,
  C_POWIETRZE,
  Guzik,
  Napis,
  type Pt,
  droga,
  gladka,
  napisGuzika,
  pl,
  punkty,
  ss,
  useGlowica,
  useRozmiar,
  wDrodze,
} from "./mechanika-oddechu-wspolne";

/* ───── model oddechu ───── */
const T_ODD = 4; // s – 15 oddechów na minutę
const T_WD = 1.6; // wdech
const T_WY = T_ODD - T_WD; // wydech
const DV = 0.5; // l – objętość spokojnego wdechu
const R_DROG = 2; // hPa·s/l – opór dróg oddechowych
const Q_MAX = DV * (Math.PI / (2 * T_WD)); // największy przepływ przy wdechu

/** stan oddechu w chwili t: k – wypełnienie (0 koniec wydechu … 1 koniec wdechu), q – przepływ (l/s, + do płuc) */
function oddech(t: number) {
  const x = ((t % T_ODD) + T_ODD) % T_ODD;
  if (x <= T_WD) {
    const a = (Math.PI * x) / T_WD;
    return { x, k: (1 - Math.cos(a)) / 2, q: Q_MAX * Math.sin(a), wdech: true };
  }
  const a = (Math.PI * (x - T_WD)) / T_WY;
  return { x, k: (1 + Math.cos(a)) / 2, q: -DV * (Math.PI / (2 * T_WY)) * Math.sin(a), wdech: false };
}

const KOSC = "#ddd6c6";
const PLUCO = "#e58fac";
const TLO_PLUCA = "#2a1f2e";

const qb = (p0: Pt, c: Pt, p2: Pt, t: number): Pt => {
  const u = 1 - t;
  return [u * u * p0[0] + 2 * u * t * c[0] + t * t * p2[0], u * u * p0[1] + 2 * u * t * c[1] + t * t * p2[1]];
};

/** cząstki płynące wzdłuż łamanej: przesunięcie `shift`, odstęp `sp`, wygaszanie przy końcach */
function czastki(p: ReturnType<typeof droga>, sp: number, shift: number, rysuj: (q: Pt, op: number, i: number) => ReactElement, klucz: string) {
  const n = Math.max(1, Math.floor(p.total / sp));
  const out: ReactElement[] = [];
  for (let i = 0; i < n; i++) {
    const s = (((i * sp + shift) % (n * sp)) + n * sp) % (n * sp);
    if (s > p.total) continue;
    const op = clamp(Math.min(s, p.total - s) / 14, 0, 1);
    if (op <= 0.02) continue;
    out.push(<g key={`${klucz}${i}`}>{rysuj(wDrodze(p, s), op, i)}</g>);
  }
  return out;
}

export default function MechanikaOddechu() {
  const widok = useSceneValue<string>("widok", "klatka") === "pecherzyk" ? "pecherzyk" : "klatka";
  const ext = clamp(Number(useSceneValue<number>("czas", 0)) || 0, 0, T_ODD);
  const g = useGlowica("czas", ext, { max: T_ODD, sekundy: T_ODD, petla: 4, kwant: 0.1, skok: 0.8 });
  const { ref, maly } = useRozmiar<SVGSVGElement>();
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const o = oddech(g.v);
  const dp = Math.abs(o.q) < 1e-6 ? 0 : -R_DROG * o.q;

  const fs = maly ? 31 : 24;
  const fsS = maly ? 29 : 20;
  const fsB = maly ? 33 : 27;
  const guzik = <Guzik x={448} y={maly ? 604 : 606} w={300} h={maly ? 90 : 66} fs={fsB} label={napisGuzika(g, "Oddychaj")} opis="Oddychaj – start, pauza, dalej" onClick={g.przelacz} />;
  // napis fazy: przy klatce – w lewym górnym rogu, przy pęcherzyku – w panelu pod tabelą
  const fx = widok === "klatka" ? 14 : 472;
  const fy = widok === "klatka" ? 44 : 400;
  const faza = (
    <>
      <Napis x={fx} y={fy} anchor="start" color={B.text} size={fsB} weight={750}>
        {o.wdech ? "WDECH" : "WYDECH"}
      </Napis>
      <Napis x={fx} y={fy + fsS * 1.25} anchor="start" color={B.dim} size={fsS}>
        {`${pl(o.x, 1)} s`}
      </Napis>
    </>
  );

  return (
    <SvgStage
      ref={ref}
      viewBox="0 0 760 720"
      role="img"
      aria-label={
        widok === "klatka"
          ? `Klatka piersiowa, ${o.wdech ? "wdech" : "wydech"}, ${pl(o.x, 1)} s oddechu. Ciśnienie w płucach ${dp < -0.05 ? "niższe" : dp > 0.05 ? "wyższe" : "równe"} niż na zewnątrz${Math.abs(dp) > 0.05 ? ` o ${pl(Math.abs(dp), 1)} hPa` : ""}.`
          : `Pęcherzyk płucny i naczynie włosowate. Tlen przechodzi do krwi, dwutlenek węgla do pęcherzyka. ${o.wdech ? "Wdech" : "Wydech"}.`
      }
    >
      {widok === "klatka" ? <Klatka o={o} dp={dp} fs={fs} fsS={fsS} /> : <Pecherzyk o={o} t={g.v} fs={fs} fsS={fsS} uid={uid} />}
      {faza}
      {guzik}
    </SvgStage>
  );
}

type Oddech = ReturnType<typeof oddech>;

/* ═════════════ widok 1: klatka piersiowa ═════════════ */
function Klatka({ o, dp, fs, fsS }: { o: Oddech; dp: number; fs: number; fsS: number }) {
  const { k } = o;
  const cx = 222;
  // aktywność mięśni: kurczą się w czasie wdechu, po nim powoli się rozluźniają
  const act = o.wdech ? 0.3 + 0.7 * ss(o.x, 0, 0.25) : 1 - ss(o.x, T_WD, T_WD + 0.6);
  const spoczynek = o.x < 0.05;

  // żebra: przy wdechu unoszą się (mniejsze opadanie d) i rozchodzą na boki (większe W)
  const ribs = [118, 150, 168, 178, 178, 172].map((w0, i) => {
    const y0 = 206 - 8 * k + i * 54;
    return { y0, W: w0 * (1 + 0.06 * k), d: 46 - 26 * k };
  });
  const ribPts = (r: (typeof ribs)[number], s: number): [Pt, Pt, Pt] => [
    [cx + s * 15, r.y0],
    [cx + s * r.W * 0.96, r.y0 - 6],
    [cx + s * r.W, r.y0 + r.d],
  ];

  // przepona: kopuła; przy wdechu kurczy się, spłaszcza i obniża
  const Wb = 178 * (1 + 0.06 * k);
  const yb = 574 - 8 * k;
  const h = 118 - 72 * k;
  const yD = (x: number) => {
    const u = clamp((x - cx) / Wb, -1, 1);
    return yb - h * Math.pow(1 - u * u, 0.62) + 0.1 * h * Math.exp(-(((u - 0.02) / 0.22) ** 2));
  };
  const przepona: Pt[] = Array.from({ length: 25 }, (_, i) => {
    const x = cx - Wb + (2 * Wb * i) / 24;
    return [x, yD(x)];
  });

  // serce leży na przeponie, między płucami (tylko tło)
  const H: Pt = [cx + 26, yD(cx + 26) - 50];

  const pluco = (s: 1 | -1): Pt[] => {
    const pts: Pt[] = [[cx + s * 64, 168 - 10 * k]];
    for (let i = 0; i < 5; i++) {
      const r = ribs[i]!;
      pts.push([cx + s * (r.W - 18), r.y0 + r.d - 8]);
    }
    const xo = cx + s * (Wb - 28);
    const xi = cx + s * (s > 0 ? 96 : 36);
    for (let j = 0; j <= 4; j++) {
      const x = xo + ((xi - xo) * j) / 4;
      pts.push([x, yD(x) - 9]);
    }
    if (s > 0) {
      // wcięcie sercowe płuca lewego
      pts.push([H[0] + 64, H[1] + 4], [H[0] + 38, H[1] - 46], [cx + 30, H[1] - 76], [cx + 27, 236]);
    } else {
      pts.push([cx - 32, 380], [cx - 28, 236]);
    }
    return pts;
  };

  // drzewo oskrzeli: końce rozsuwają się razem z płucami
  const rozsun = (p: Pt): Pt => [cx + (p[0] - cx) * (1 + 0.05 * k), p[1] + 26 * k * clamp((p[1] - 206) / 220, 0, 1)];
  const B0: Pt = [cx, 206];
  const bL = rozsun([cx - 70, 268]);
  const bR = rozsun([cx + 64, 272]);
  const galezie: [Pt, Pt][] = [
    [bL, rozsun([cx - 112, 236])],
    [bL, rozsun([cx - 124, 330])],
    [bL, rozsun([cx - 84, 410])],
    [bR, rozsun([cx + 110, 240])],
    [bR, rozsun([cx + 122, 322])],
  ];

  // powietrze w drogach oddechowych: słup powietrza przesuwa się razem ze zmianą objętości
  const shift = 150 * k;
  const tchawica = droga([
    [cx, -6],
    [cx, 206],
  ]);
  const oskL = droga([B0, bL, rozsun([cx - 124, 330])]);
  const oskR = droga([B0, bR, rozsun([cx + 122, 322])]);
  const kropka = (q: Pt, op: number) => <circle cx={q[0]} cy={q[1]} r={5} fill={C_POWIETRZE} opacity={0.85 * op} />;

  const mies = C_MIESIEN;
  const miesOp = 0.3 + 0.65 * act;
  const qStr = Math.abs(o.q) / Q_MAX;

  // panel
  const px = 446;
  const gx = 598;
  const gy = 418;
  const gr = 74;
  const delta = clamp(dp / 1.2, -1, 1);
  const kat = (d: number) => (d * 70 * Math.PI) / 180;
  const naLuku = (d: number, r: number): Pt => [gx + r * Math.sin(kat(d)), gy - r * Math.cos(kat(d))];
  const luk = (r: number) => {
    const a = naLuku(-1, r);
    const b = naLuku(1, r);
    return `M${a[0].toFixed(1)},${a[1].toFixed(1)} A${r},${r} 0 0 1 ${b[0].toFixed(1)},${b[1].toFixed(1)}`;
  };
  const igla = naLuku(delta, gr - 12);
  const sonda: Pt = [cx + 112, 316 + 10 * k];

  const plynie = Math.abs(o.q) > 0.02;
  const tekstMiesni = spoczynek ? "w spoczynku" : o.wdech ? "kurczą się" : "rozluźniają się";
  const tekstObj = o.q > 0.02 ? "rośnie ↑" : o.q < -0.02 ? "maleje ↓" : "bez zmian";
  const tekstCisn = dp < -0.05 ? `niższe o ${pl(-dp, 1)} hPa` : dp > 0.05 ? `wyższe o ${pl(dp, 1)} hPa` : "równe";
  const tekstPow = !plynie ? "nie płynie" : o.q > 0 ? "wpływa ↓" : "wypływa ↑";

  return (
    <>
      {/* zarys tułowia */}
      {[-1, 1].map((s) => (
        <path
          key={`t${s}`}
          d={gladka([
            [cx + s * 46, 40],
            [cx + s * 62, 120],
            [cx + s * 150, 156],
            [cx + s * (ribs[2]!.W + 14), ribs[2]!.y0 + 30],
            [cx + s * (ribs[4]!.W + 16), ribs[4]!.y0 + 40],
            [cx + s * (Wb + 6), yb + 40],
            [cx + s * 168, 712],
          ])}
          fill="none"
          stroke={B.line}
          strokeWidth={2.5}
          pointerEvents="none"
        />
      ))}

      {/* serce (tło) */}
      <ellipse cx={H[0]} cy={H[1]} rx={54} ry={44} transform={`rotate(-28 ${H[0]} ${H[1]})`} fill={C_MIESIEN} fillOpacity={0.14} stroke={C_MIESIEN} strokeOpacity={0.3} pointerEvents="none" />

      <SvgPart id="pluca" anchor={[cx - 120, 420]}>
        {([-1, 1] as const).map((s) => (
          <path key={s} d={gladka(pluco(s), true)} fill={PLUCO} fillOpacity={0.13 + 0.05 * k} stroke={PLUCO} strokeOpacity={0.75} strokeWidth={2.5} />
        ))}
        <Napis x={cx - 112} y={388} color={B.text} size={fs} weight={650}>
          płuca
        </Napis>
      </SvgPart>

      {/* oskrzela i pęcherzyki */}
      <g pointerEvents="none">
        <polyline points={punkty([bL, B0, bR])} fill="none" stroke="#bdb8cf" strokeOpacity={0.55} strokeWidth={14} strokeLinejoin="round" strokeLinecap="round" />
        {galezie.map(([a, b], i) => (
          <line key={i} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke="#bdb8cf" strokeOpacity={0.45} strokeWidth={7} strokeLinecap="round" />
        ))}
      </g>
      <SvgPart id="pecherzyki" anchor={[cx + 150, 214]}>
        {galezie.map(([, b], i) =>
          [
            [0, 0],
            [11, -6],
            [9, 9],
            [-9, 8],
          ].map(([dx, dy], j) => (
            <circle key={`${i}-${j}`} cx={b[0] + dx!} cy={b[1] + dy!} r={7 * (1 + 0.18 * k)} fill="#f3e3ea" fillOpacity={0.35} stroke="#f3e3ea" strokeOpacity={0.6} strokeWidth={1.5} />
          )),
        )}
      </SvgPart>

      <SvgPart id="tchawica" anchor={[cx + 40, 92]}>
        <rect x={cx - 16} y={60} width={32} height={146} rx={10} fill="rgba(255,255,255,0.05)" stroke="#bdb8cf" strokeOpacity={0.6} strokeWidth={2} />
        {Array.from({ length: 8 }, (_, i) => (
          <path key={i} d={`M${cx - 15},${74 + i * 17} Q${cx},${80 + i * 17} ${cx + 15},${74 + i * 17}`} fill="none" stroke={KOSC} strokeOpacity={0.45} strokeWidth={3} />
        ))}
        <Napis x={cx + 30} y={132} anchor="start" color={B.muted} size={fsS}>
          tchawica
        </Napis>
      </SvgPart>

      {/* powietrze */}
      <g pointerEvents="none">
        {czastki(tchawica, 24, shift, kropka, "t")}
        {czastki(oskL, 24, shift, kropka, "l")}
        {czastki(oskR, 24, shift, kropka, "r")}
        {plynie && (
          <g opacity={0.35 + 0.65 * qStr} stroke={C_POWIETRZE} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" fill="none">
            <line x1={cx - 48} y1={24} x2={cx - 48} y2={96} />
            {o.q > 0 ? <path d={`M${cx - 62},${80} L${cx - 48},${98} L${cx - 34},${80}`} /> : <path d={`M${cx - 62},${40} L${cx - 48},${22} L${cx - 34},${40}`} />}
          </g>
        )}
      </g>

      {/* żebra i mostek */}
      <SvgPart id="zebra" anchor={[cx + ribs[1]!.W + 4, ribs[1]!.y0 + 18]}>
        {ribs.map((r, i) =>
          [-1, 1].map((s) => {
            const [a, c, b] = ribPts(r, s);
            return <path key={`${i}${s}`} d={`M${a[0]},${a[1]} Q${c[0]},${c[1]} ${b[0]},${b[1]}`} fill="none" stroke={KOSC} strokeOpacity={0.55} strokeWidth={7} strokeLinecap="round" />;
          }),
        )}
        <rect x={cx - 9} y={226 - 8 * k} width={18} height={232} rx={9} fill={KOSC} fillOpacity={0.22} />
        <Napis x={cx + 124} y={186 - 8 * k} anchor="start" color={B.muted} size={fsS}>
          żebra
        </Napis>
      </SvgPart>

      <SvgPart id="miesnie-miedzyzebrowe" anchor={[cx - ribs[3]!.W - 2, ribs[3]!.y0 + 6]}>
        {ribs.slice(0, 5).map((r, i) =>
          [-1, 1].map((s) =>
            [0.5, 0.68, 0.86].map((t) => {
              const a = qb(...ribPts(r, s), t);
              const b = qb(...ribPts(ribs[i + 1]!, s), t - 0.07);
              return <line key={`${i}${s}${t}`} x1={a[0]} y1={a[1] + 7} x2={b[0]} y2={b[1] - 7} stroke={mies} strokeOpacity={miesOp} strokeWidth={4 + 2 * act} strokeLinecap="round" />;
            }),
          ),
        )}
      </SvgPart>

      <SvgPart id="przepona" anchor={[cx + Wb - 30, yD(cx + Wb - 30) - 18]}>
        <path d={gladka(przepona)} fill="none" stroke={mies} strokeOpacity={0.35 + 0.6 * act} strokeWidth={14} strokeLinecap="round" />
        <Napis x={cx} y={yb + 56} color={B.text} size={fs} weight={650}>
          przepona
        </Napis>
        <Napis x={cx} y={yb + 56 + fsS * 1.2} color={B.dim} size={fsS}>
          {spoczynek ? "kopuła – rozluźniona" : o.wdech ? "kurczy się i obniża" : "unosi się w kopułę"}
        </Napis>
      </SvgPart>

      {/* ───── panel: łańcuch przyczyn ───── */}
      <rect x={px - 14} y={6} width={322} height={588} rx={20} fill={B.panel} stroke={B.line} pointerEvents="none" />
      <Napis x={px} y={42} anchor="start" size={fsS}>
        1. mięśnie oddechowe
      </Napis>
      <Napis x={px} y={42 + fs * 1.25} anchor="start" color={o.wdech && !spoczynek ? "#e7a4ad" : B.muted} size={fs} weight={700}>
        {tekstMiesni}
      </Napis>
      <Napis x={px} y={146} anchor="start" size={fsS}>
        2. objętość płuc
      </Napis>
      <Napis x={px} y={146 + fs * 1.25} anchor="start" color={B.text} size={fs} weight={700}>
        {tekstObj}
      </Napis>
      {/* pasek: ile powietrza wpłynęło od końca wydechu (0 … 0,5 l) */}
      <rect x={px} y={146 + fs * 1.25 + 14} width={214} height={12} rx={6} fill={B.line} pointerEvents="none" />
      <rect x={px} y={146 + fs * 1.25 + 14} width={Math.max(0.01, 214 * k)} height={12} rx={6} fill={C_POWIETRZE} fillOpacity={0.75} pointerEvents="none" />
      <Napis x={px + 300} y={146 + fs * 1.25 + 26} anchor="end" color={B.dim} size={fsS * 0.9}>
        0,5 l
      </Napis>

      <SvgPart id="barometr" anchor={[gx + gr + 18, gy - gr + 6]}>
        <Napis x={px} y={250} anchor="start" size={fsS}>
          3. ciśnienie w płucach
        </Napis>
        <Napis x={px} y={250 + fs * 1.25} anchor="start" color={B.text} size={fs} weight={700}>
          {tekstCisn}
        </Napis>
        <path d={luk(gr)} fill="none" stroke={B.line} strokeWidth={12} strokeLinecap="round" />
        <path d={`M${naLuku(-1, gr)[0]},${naLuku(-1, gr)[1]} A${gr},${gr} 0 0 1 ${gx},${gy - gr}`} fill="none" stroke={C_POWIETRZE} strokeOpacity={0.3} strokeWidth={12} strokeLinecap="round" />
        {[-1, -0.5, 0, 0.5, 1].map((d) => {
          const a = naLuku(d, gr + 10);
          const b = naLuku(d, gr - 10);
          return <line key={d} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={d === 0 ? B.text : B.dim} strokeWidth={d === 0 ? 3 : 2} />;
        })}
        <Napis x={gx} y={gy - gr - 16} size={fsS * 0.85} color={B.dim}>
          na zewnątrz
        </Napis>
        <Napis x={gx - gr + 4} y={gy + fsS * 1.1} size={fsS * 0.9} color={B.dim}>
          niższe
        </Napis>
        <Napis x={gx + gr - 4} y={gy + fsS * 1.1} size={fsS * 0.9} color={B.dim}>
          wyższe
        </Napis>
        <line x1={gx} y1={gy} x2={igla[0]} y2={igla[1]} stroke={B.text} strokeWidth={5} strokeLinecap="round" />
        <circle cx={gx} cy={gy} r={9} fill={B.text} />
        {/* sonda barometru w płucu */}
        <polyline points={punkty([sonda, [sonda[0] + 60, sonda[1]], [gx - gr - 26, gy - 20]])} fill="none" stroke={B.muted} strokeOpacity={0.6} strokeWidth={2} strokeDasharray="6 6" />
        <circle cx={sonda[0]} cy={sonda[1]} r={7} fill={B.text} stroke={TLO_PLUCA} strokeWidth={2} />
      </SvgPart>

      <Napis x={px} y={496} anchor="start" size={fsS}>
        4. powietrze
      </Napis>
      <Napis x={px} y={496 + fs * 1.25} anchor="start" color={plynie ? C_POWIETRZE : B.muted} size={fs} weight={700}>
        {tekstPow}
      </Napis>
    </>
  );
}
/* ═════════════ widok 2: pęcherzyk płucny ═════════════ */
const P_C: Pt = [236, 300];
const P_R = 158;
const KAP_R = 202;
const KAPILARA = droga([
  [P_C[0] + KAP_R * Math.cos((165 * Math.PI) / 180) - 13, P_C[1] + KAP_R * Math.sin((165 * Math.PI) / 180) - 48],
  ...Array.from({ length: 31 }, (_, i): Pt => {
    const th = ((165 - i * 5) * Math.PI) / 180;
    return [P_C[0] + KAP_R * Math.cos(th), P_C[1] + KAP_R * Math.sin(th)];
  }),
  [P_C[0] + KAP_R * Math.cos((15 * Math.PI) / 180) + 13, P_C[1] + KAP_R * Math.sin((15 * Math.PI) / 180) - 48],
]);
const OSKRZELIK = droga([
  [26, 4],
  [150, 186],
]);
/** cząsteczki gazów w pęcherzyku: stałe położenia (powtarzalne) + lekkie drganie */
const W_PECH = (() => {
  const rnd = seeded(31);
  const out: { x: number; y: number; f: number; co2: boolean }[] = [];
  while (out.length < 17) {
    const a = rnd() * Math.PI * 2;
    const r = Math.sqrt(rnd()) * (P_R - 34);
    const x = P_C[0] + r * Math.cos(a);
    const y = P_C[1] + r * Math.sin(a);
    if (Math.abs(y - P_C[1] - 8) < 40 && Math.abs(x - P_C[0]) < 90) continue; // miejsce na napisy
    out.push({ x, y, f: rnd() * Math.PI * 2, co2: out.length % 4 === 3 });
  }
  return out;
})();
const PROM = (th: number, r: number): Pt => [P_C[0] + r * Math.cos((th * Math.PI) / 180), P_C[1] + r * Math.sin((th * Math.PI) / 180)];
const DYF_O2 = [128, 92, 56];
const DYF_CO2 = [110, 74];

function Pecherzyk({ o, t, fs, fsS, uid }: { o: Oddech; t: number; fs: number; fsS: number; uid: string }) {
  const { k } = o;
  const R = P_R * (1 + 0.035 * k);
  const grad = `kap-${uid}`;

  // krwinki płyną w lewo → w prawo; po drodze pod pęcherzykiem zabierają tlen
  const sp = KAPILARA.total / 10;
  const krwShift = (t / T_ODD) * 2 * sp;
  const krwinki = czastki(
    KAPILARA,
    sp,
    krwShift,
    (q, op, i) => {
      const s = (((i * sp + krwShift) % (10 * sp)) + 10 * sp) % (10 * sp);
      const col = mix(C_KRWINKA_PUSTA, C_O2, ss(s / KAPILARA.total, 0.28, 0.72));
      return <ellipse cx={q[0]} cy={q[1]} rx={12} ry={8} fill={col} stroke="rgba(0,0,0,0.35)" strokeWidth={1} opacity={op} />;
    },
    "k",
  );
  // powietrze w oskrzeliku
  const pow = czastki(OSKRZELIK, 26, 120 * k, (q, op) => <circle cx={q[0]} cy={q[1]} r={5} fill={C_POWIETRZE} opacity={0.8 * op} />, "p");

  // cząsteczki przechodzące przez ścianę (okres 2 s)
  const przejscie = (th: number, zDo: boolean, faza: number, kolor: string, klucz: string) => {
    const u = (((t / 2 + faza) % 1) + 1) % 1;
    const r = zDo ? 118 + (KAP_R - 118) * u : KAP_R - (KAP_R - 118) * u;
    const q = PROM(th, r);
    const op = clamp(Math.min(u, 1 - u) / 0.12, 0, 1);
    return <circle key={klucz} cx={q[0]} cy={q[1]} r={7} fill={kolor} opacity={op} />;
  };
  const strzalka = (th: number, zDo: boolean, kolor: string, klucz: string) => {
    const a = PROM(th, zDo ? 124 : KAP_R - 8);
    const b = PROM(th, zDo ? KAP_R - 8 : 124);
    const ang = (Math.atan2(b[1] - a[1], b[0] - a[0]) * 180) / Math.PI;
    return (
      <g key={klucz}>
        <line x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={kolor} strokeWidth={3} strokeOpacity={0.7} strokeLinecap="round" />
        <path d="M-9,-7 L2,0 L-9,7" transform={`translate(${b[0]} ${b[1]}) rotate(${ang})`} fill="none" stroke={kolor} strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" />
      </g>
    );
  };

  // panel
  const px = 480;
  const c1 = 632;
  const c2 = 752;
  const kol = o.wdech ? c1 : c2;
  const wiersze: { n: string; a: string; b: string; c: string }[] = [
    { n: "O₂", a: "21%", b: "16%", c: C_O2 },
    { n: "CO₂", a: "0,04%", b: "4%", c: C_CO2 },
    { n: "N₂", a: "78%", b: "78%", c: B.muted },
    { n: "para", a: "mało", b: "dużo", c: B.cyan },
  ];

  return (
    <>
      <defs>
        <linearGradient id={grad} gradientUnits="userSpaceOnUse" x1={60} y1={0} x2={412} y2={0}>
          <stop offset="0" stopColor={C_DEOX} />
          <stop offset="0.3" stopColor={C_DEOX} />
          <stop offset="0.7" stopColor={C_O2} />
          <stop offset="1" stopColor={C_O2} />
        </linearGradient>
      </defs>

      <SvgPart id="oskrzelik" anchor={[112, 30]}>
        <polyline points={punkty(OSKRZELIK.pts)} fill="none" stroke="#bdb8cf" strokeOpacity={0.25} strokeWidth={52} strokeLinecap="round" />
        <polyline points={punkty(OSKRZELIK.pts)} fill="none" stroke="#0b0b1d" strokeWidth={44} strokeLinecap="round" />
        {pow}
        <Napis x={120} y={56} anchor="start" color={B.muted} size={fsS}>
          oskrzelik
        </Napis>
      </SvgPart>

      <SvgPart id="pecherzyk" anchor={[P_C[0] + 64, P_C[1] - 110]}>
        <circle cx={P_C[0]} cy={P_C[1]} r={R} fill={C_POWIETRZE} fillOpacity={0.05} />
        {W_PECH.map((m, i) => {
          const x = m.x + 6 * Math.sin(t * 1.7 + m.f);
          const y = m.y + 6 * Math.cos(t * 1.3 + m.f * 1.7);
          return <circle key={i} cx={x} cy={y} r={7} fill={m.co2 ? C_CO2 : C_O2} opacity={0.9} />;
        })}
        <Napis x={P_C[0]} y={P_C[1] - 4} color={C_O2} size={fs} weight={700}>
          dużo O₂
        </Napis>
        <Napis x={P_C[0]} y={P_C[1] + fs * 1.15} color={C_CO2} size={fsS} weight={650}>
          mało CO₂
        </Napis>
      </SvgPart>

      <SvgPart id="sciana" anchor={PROM(-30, P_R)}>
        <circle cx={P_C[0]} cy={P_C[1]} r={R} fill="none" stroke="#efdbe5" strokeOpacity={0.75} strokeWidth={4} />
        <Napis x={P_C[0]} y={632} color={B.muted} size={fsS}>
          ściana: 1 warstwa komórek
        </Napis>
      </SvgPart>

      <SvgPart id="naczynie-wlosowate" anchor={[430, 250]}>
        <polyline points={punkty(KAPILARA.pts)} fill="none" stroke={`url(#${grad})`} strokeOpacity={0.3} strokeWidth={34} strokeLinecap="round" strokeLinejoin="round" />
        <polyline points={punkty(KAPILARA.pts)} fill="none" stroke={`url(#${grad})`} strokeOpacity={0.7} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
        {krwinki}
        <Napis x={8} y={586} anchor="start" color={C_DEOX} size={fsS} weight={650}>
          krew: mało O₂
        </Napis>
        <Napis x={470} y={586} anchor="end" color={C_O2} size={fsS} weight={650}>
          dużo O₂
        </Napis>
      </SvgPart>

      <SvgPart id="dyfuzja-o2" anchor={PROM(140, 176)}>
        {DYF_O2.map((th, i) => strzalka(th, true, C_O2, `so${i}`))}
        {DYF_O2.map((th, i) => przejscie(th, true, i * 0.33, C_O2, `po${i}`))}
      </SvgPart>
      <SvgPart id="dyfuzja-co2" anchor={PROM(40, 176)}>
        {DYF_CO2.map((th, i) => strzalka(th, false, C_CO2, `sc${i}`))}
        {DYF_CO2.map((th, i) => przejscie(th, false, 0.15 + i * 0.5, C_CO2, `pc${i}`))}
      </SvgPart>

      {/* ───── panel: skład powietrza ───── */}
      <SvgPart id="sklad" anchor={[740, 22]}>
        <rect x={px - 12} y={6} width={286} height={330} rx={20} fill={B.panel} stroke={B.line} />
        <rect x={kol - 98} y={70} width={102} height={258} rx={12} fill={B.accent} fillOpacity={0.08} stroke={B.accent} strokeOpacity={0.35} />
        <Napis x={px} y={44} anchor="start" size={fsS}>
          skład powietrza
        </Napis>
        <Napis x={c1} y={104} anchor="end" color={o.wdech ? B.text : B.muted} size={fsS} weight={650}>
          wdech
        </Napis>
        <Napis x={c2} y={104} anchor="end" color={!o.wdech ? B.text : B.muted} size={fsS} weight={650}>
          wydech
        </Napis>
        {wiersze.map((w, i) => (
          <g key={w.n}>
            <Napis x={px} y={160 + i * 50} anchor="start" color={w.c} size={fsS} weight={650}>
              {w.n}
            </Napis>
            <Napis x={c1} y={160 + i * 50} anchor="end" color={B.text} size={fsS}>
              {w.a}
            </Napis>
            <Napis x={c2} y={160 + i * 50} anchor="end" color={B.text} size={fsS} weight={i < 2 ? 700 : 400}>
              {w.b}
            </Napis>
          </g>
        ))}
      </SvgPart>
    </>
  );
}
