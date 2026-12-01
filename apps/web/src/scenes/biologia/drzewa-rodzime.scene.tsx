// zespół: b5
/**
 * Nasze drzewa (2D, SVG) – dwa widoki jednej sceny (`widok`):
 *
 *  "klucz" – klucz do oznaczania drzew (silnik i układ planszy: `krolestwa-organizmow-wspolne.tsx`), osobno dla grupy:
 *    grupa = "iglaste": sosna zwyczajna, świerk pospolity, jodła pospolita, modrzew europejski, cis pospolity,
 *            jałowiec pospolity. Pytania: jak wyrastają igły (pęczki / po 2 / po 3 w okółkach / pojedynczo) →
 *            jaka igła (kłująca, czworograniasta / płaska) → spód igły (dwa białe paski, wcięty koniec / jasnozielony,
 *            zaostrzony). Rysunek: gałązka (igły), szyszka albo nasiono w osnówce (cis), szyszkojagody (jałowiec);
 *            przy jodle i cisie jedna igła leży odwrócona spodem do góry.
 *    grupa = "lisciaste": dąb szypułkowy, klon zwyczajny, lipa drobnolistna, brzoza brodawkowata, buk zwyczajny,
 *            olcha czarna, jesion wyniosły i kasztanowiec zwyczajny (pospolity w miastach, ale obcy – z Bałkanów).
 *            Pytania: liść złożony czy pojedynczy → układ listków (dłoniasty / pierzasty) albo klapy → jakie klapy
 *            (zaokrąglone / ostre) albo kształt blaszki (sercowaty / trójkątny / jajowaty / okrągły z wcięciem).
 *            Rysunek: liść, owoc i pasek kory.
 *    Cechy podświetlane: "igly", "spod", "szyszka", "lisc", "brzeg", "owoc", "kora". Rysunki schematyczne, nie w skali.
 *  "formy" – cztery formy roślin okrytonasiennych obok siebie: roślina zielna (mniszek lekarski), krzewinka (borówka
 *    czarna), krzew (leszczyna pospolita) i drzewo (dąb). Przełącznik `drewno` wyróżnia zdrewniałe pędy akcentem
 *    (inaczej są brązowe); zielone, miękkie pędy są zielone. Wysokości podpisane, rysunki NIE w skali.
 *
 * Elementy (id → YAML `parts`):
 *   klucz: "okaz", "pytanie", "wynik";   formy: "zielna", "krzewinka", "krzew", "drzewo".
 * Stan (`params` / `state` / `controls`):
 *   widok   ("klucz")   – "klucz" | "formy",
 *   grupa   ("iglaste") – "iglaste" | "lisciaste",
 *   okaz    ("auto")    – "auto" albo okaz: sosna, swierk, jodla, modrzew, cis, jalowiec / dab, klon, lipa, brzoza, buk,
 *                         olcha, jesion, kasztanowiec,
 *   sciezka ("")        – odpowiedzi z kroku przewodnika, np. "pojedynczo/plaska"; identyfikatory odpowiedzi:
 *                         iglaste: peczki, po-dwie, po-trzy, pojedynczo, kluje, plaska, paski, bez-paskow;
 *                         liściaste: zlozony, pojedynczy, dlon, pioro, klapy, cala, oble, ostre, serce, trojkat, jajo, okragly,
 *   drewno  (false)     – widok „formy”: zdrewniałe pędy w akcencie (inaczej brązowe).
 */
import { SvgPart, SvgStage, useSceneValue } from "../kit";
import { B, FONT } from "./svg-wspolne";
import { HL, KRESKA, Klucz, linia, obrys, type KluczDane, type RysProps } from "./krolestwa-organizmow-wspolne";

type Pt = [number, number];

const D = {
  igla: "#4f9a5c",
  iglaJasna: "#8cc48a",
  galazka: "#8a6a45",
  szyszka: "#a77a4a",
  szyszkaCiemna: "#6f5334",
  lisc: "#6fae5c",
  liscCiemny: "#3f7a3c",
  nerw: "#2f5a2c",
  zoladz: "#b98a4a",
  skrzydlak: "#d8c08a",
  czerwony: "#d9534f",
  granat: "#4a5a8a",
  kora: "#7d6c5a",
} as const;

/* ───────────── geometria liści ───────────── */

function bez3(a: Pt, b: Pt, c: Pt, d: Pt, n = 10): Pt[] {
  const out: Pt[] = [];
  for (let i = 0; i <= n; i++) {
    const t = i / n;
    const u = 1 - t;
    out.push([
      u * u * u * a[0] + 3 * u * u * t * b[0] + 3 * u * t * t * c[0] + t * t * t * d[0],
      u * u * u * a[1] + 3 * u * u * t * b[1] + 3 * u * t * t * c[1] + t * t * t * d[1],
    ]);
  }
  return out;
}

/** Kontur z odcinków Béziera: [start, [c1, c2, koniec], …]. */
function kontur(start: Pt, segs: [Pt, Pt, Pt][], n = 10): Pt[] {
  const out: Pt[] = [];
  let p = start;
  for (const [c1, c2, e] of segs) {
    const pts = bez3(p, c1, c2, e, n);
    out.push(...(out.length ? pts.slice(1) : pts));
    p = e;
  }
  return out;
}

/** Ząbki: co drugi punkt konturu wypchnięty na zewnątrz (od środka ciężkości). */
function zabki(pts: Pt[], amp: number): Pt[] {
  const cx = pts.reduce((s, p) => s + p[0], 0) / pts.length;
  const cy = pts.reduce((s, p) => s + p[1], 0) / pts.length;
  return pts.map((p, i) => {
    if (i % 2 === 0 || i === pts.length - 1) return p;
    const a = pts[i - 1]!;
    const b = pts[i + 1]!;
    let nx = -(b[1] - a[1]);
    let ny = b[0] - a[0];
    const l = Math.hypot(nx, ny) || 1;
    nx /= l;
    ny /= l;
    if (nx * (p[0] - cx) + ny * (p[1] - cy) < 0) {
      nx = -nx;
      ny = -ny;
    }
    return [p[0] + nx * amp, p[1] + ny * amp];
  });
}

const sciezka = (pts: Pt[]) => `M ${pts.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(" L ")} Z`;

/** Przesunięcie, obrót (stopnie) i skala zbioru punktów. */
function ustaw(pts: Pt[], x: number, y: number, rot = 0, s = 1): Pt[] {
  const r = (rot * Math.PI) / 180;
  const c = Math.cos(r);
  const sn = Math.sin(r);
  return pts.map(([px, py]) => [x + (px * c - py * sn) * s, y + (px * sn + py * c) * s]);
}

/** Liść dębu: oś pionowa (nasada na dole), zaokrąglone klapy z głębokimi wcięciami, uszka przy nasadzie. */
function konturDebu(): Pt[] {
  const N = 90;
  const L = 130;
  const prawa: Pt[] = [];
  for (let i = 0; i <= N; i++) {
    const t = i / N;
    const env = Math.pow(Math.sin(Math.PI * Math.min(1, 0.08 + t * 0.95)), 0.75);
    const klapa = 0.38 + 0.62 * Math.pow(0.5 + 0.5 * Math.cos(2 * Math.PI * 4.5 * t), 0.7);
    prawa.push([42 * env * klapa + (t < 0.06 ? 6 : 0), L / 2 - t * L]);
  }
  const lewa = prawa.map(([x, y]) => [-x, y] as Pt).reverse();
  return [...prawa, ...lewa];
}

/** Liść klonu zwyczajnego: pięć klap z ostrymi ząbkami (współrzędne biegunowe, nasada w (0, 0)). */
function konturKlonu(): Pt[] {
  const R = 64;
  const klapy = [
    { a: -100, l: 0.72 },
    { a: -50, l: 0.95 },
    { a: 0, l: 1 },
    { a: 50, l: 0.95 },
    { a: 100, l: 0.72 },
  ];
  const out: Pt[] = [];
  for (let d = -138; d <= 138; d += 2) {
    let m = 0;
    let dl = 0.6;
    for (const k of klapy) {
      const g = Math.exp(-(((d - k.a) / 15) ** 2));
      if (g > m) {
        m = g;
        dl = k.l;
      }
    }
    const zab = m > 0.2 ? 0.1 * m * Math.abs(Math.sin(((d + 7) * Math.PI) / 9)) : 0;
    const r = R * dl * (0.4 + 0.6 * m + zab) * (Math.abs(d) > 120 ? 0.7 : 1);
    const a = (d * Math.PI) / 180;
    out.push([r * Math.sin(a), -r * Math.cos(a)]);
  }
  out.push([0, 6]);
  return out;
}

const KONTUR_LIPY = zabki(
  kontur(
    [0, -64],
    [
      [[28, -52], [58, -22], [54, 8]],
      [[50, 34], [18, 40], [2, 26]],
      [[-16, 42], [-50, 34], [-54, 8]],
      [[-58, -22], [-28, -52], [0, -64]],
    ],
    14,
  ),
  2.6,
);
const KONTUR_BRZOZY = zabki(
  kontur(
    [0, -64],
    [
      [[12, -40], [48, -4], [44, 16]],
      [[38, 30], [10, 32], [0, 32]],
      [[-10, 32], [-38, 30], [-44, 16]],
      [[-48, -4], [-12, -40], [0, -64]],
    ],
    14,
  ),
  3,
);
const KONTUR_BUKU = kontur(
  [0, -66],
  [
    [[32, -48], [42, -2], [28, 26]],
    [[18, 42], [-18, 42], [-28, 26]],
    [[-42, -2], [-32, -48], [0, -66]],
  ],
  14,
);
const KONTUR_OLCHY = zabki(
  kontur(
    [-5, -54],
    [
      [[-38, -60], [-52, -6], [-34, 18]],
      [[-22, 36], [22, 36], [34, 18]],
      [[52, -6], [38, -60], [5, -54]],
      [[3, -50], [-3, -50], [-5, -54]],
    ],
    12,
  ),
  2.2,
);
/** Listek (kasztanowca, jesionu): od nasady (0, 0) w górę, długość l, szerokość w. */
function listek(l: number, w: number, odwrotnie = false): Pt[] {
  const sz = odwrotnie ? 0.68 : 0.42;
  return zabki(
    kontur(
      [0, 0],
      [
        [[w * 0.3, -l * 0.1], [w, -l * sz], [w * 0.5, -l * 0.86]],
        [[w * 0.25, -l * 0.96], [0, -l], [0, -l]],
        [[0, -l], [-w * 0.25, -l * 0.96], [-w * 0.5, -l * 0.86]],
        [[-w, -l * sz], [-w * 0.3, -l * 0.1], [0, 0]],
      ],
      8,
    ),
    1.6,
  );
}

/** Nerwy liścia: główny i boczne (linie od osi do brzegu – umowne). */
function Nerwy({ x, y, dl, n, rozp, k }: { x: number; y: number; dl: number; n: number; rozp: number; k: number }) {
  return (
    <g>
      <line x1={x} y1={y} x2={x} y2={y - dl} stroke={D.nerw} strokeWidth={1.6 * k} />
      {Array.from({ length: n }, (_, i) => {
        const yy = y - dl * (0.18 + (0.7 * i) / n);
        const w = rozp * Math.sin(Math.PI * (0.18 + (0.7 * i) / n));
        return (
          <g key={i}>
            <line x1={x} y1={yy} x2={x + w} y2={yy - w * 0.55} stroke={D.nerw} strokeWidth={1 * k} />
            <line x1={x} y1={yy} x2={x - w} y2={yy - w * 0.55} stroke={D.nerw} strokeWidth={1 * k} />
          </g>
        );
      })}
    </g>
  );
}

/** Pasek kory (prawy dolny róg ramki). */
function Kora({ hl, k, rodzaj }: { hl: ReadonlySet<string>; k: number; rodzaj: string }) {
  const x = 214;
  const y = 152;
  const w = 76;
  const h = 40;
  const on = hl.has("kora");
  const tlo: Record<string, string> = { dab: "#5f5246", klon: "#7b746a", lipa: "#6f675d", brzoza: "#e9e6dc", buk: "#9b9a96", olcha: "#4c4038", jesion: "#837c70", kasztanowiec: "#6e6155" };
  const rysy: Record<string, string> = {
    dab: "M 220 154 L 222 190 M 232 152 L 229 192 M 244 154 L 247 190 M 258 152 L 255 192 M 272 154 L 274 190 M 284 152 L 282 192",
    klon: "M 228 156 L 229 188 M 248 154 L 247 190 M 268 156 L 269 188",
    lipa: "M 226 156 L 227 190 M 242 154 L 241 190 M 258 156 L 259 190 M 274 154 L 273 190",
    brzoza: "M 222 162 L 236 162 M 246 170 L 262 170 M 228 180 L 240 180 M 266 158 L 282 158 M 270 184 L 284 184",
    buk: "",
    olcha: "M 222 154 L 222 190 M 238 152 L 238 192 M 254 154 L 254 190 M 270 152 L 270 192 M 216 170 L 290 170",
    jesion: "M 220 154 L 236 172 L 220 190 M 236 154 L 252 172 L 236 190 M 252 154 L 268 172 L 252 190 M 268 154 L 284 172 L 268 190",
    kasztanowiec: "M 220 160 L 240 158 M 244 168 L 268 166 M 226 178 L 250 180 M 258 186 L 284 184 M 262 156 L 284 158",
  };
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={5} fill={tlo[rodzaj] ?? D.kora} stroke={on ? HL : KRESKA} strokeWidth={(on ? 3.4 : 1.4) * k} />
      {rysy[rodzaj] && <path d={rysy[rodzaj]} fill="none" stroke={rodzaj === "brzoza" ? "#2a2630" : "#2e2924"} strokeWidth={(rodzaj === "brzoza" ? 3 : 2) * k} strokeLinecap="round" />}
      {rodzaj === "buk" && <ellipse cx={252} cy={172} rx={20} ry={8} fill="#b9b8b2" fillOpacity={0.6} />}
    </g>
  );
}

/* ───────────── drzewa iglaste ───────────── */

/** Gałązka: prosta od (x0, y0) do (x1, y1); zwraca punkty co `n`-tą część. */
function punkty(x0: number, y0: number, x1: number, y1: number, n: number): Pt[] {
  return Array.from({ length: n }, (_, i) => {
    const t = (i + 0.5) / n;
    return [x0 + (x1 - x0) * t, y0 + (y1 - y0) * t];
  });
}

function Galazka({ x0, y0, x1, y1, k }: { x0: number; y0: number; x1: number; y1: number; k: number }) {
  return <line x1={x0} y1={y0} x2={x1} y2={y1} stroke={D.galazka} strokeWidth={4 * k} strokeLinecap="round" />;
}

/** Szyszka: elipsa z łuskami (romby). */
function Szyszka({ x, y, rx, ry, rot = 0, hl, k, kolor = D.szyszka }: { x: number; y: number; rx: number; ry: number; rot?: number; hl: ReadonlySet<string>; k: number; kolor?: string }) {
  const rzedy = Math.max(3, Math.round(ry / 8));
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot})`}>
      <ellipse cx={0} cy={0} rx={rx} ry={ry} {...obrys(hl.has("szyszka"), kolor, k, 0.9)} />
      {Array.from({ length: rzedy }, (_, i) => {
        const yy = -ry + ((i + 0.7) * 2 * ry) / (rzedy + 0.4);
        const w = rx * Math.sqrt(Math.max(0, 1 - (yy / ry) ** 2));
        return <path key={i} d={`M ${-w * 0.9} ${yy} Q 0 ${yy + 6} ${w * 0.9} ${yy}`} fill="none" stroke={D.szyszkaCiemna} strokeWidth={1.3 * k} />;
      })}
    </g>
  );
}

function Sosna({ hl, k }: RysProps) {
  const on = hl.has("igly");
  return (
    <g>
      <Galazka x0={16} y0={170} x1={170} y1={40} k={k} />
      {punkty(16, 170, 170, 40, 7).map(([x, y], i) => (
        <g key={i}>
          <line x1={x} y1={y} x2={x - 30} y2={y - 46} {...linia(on, D.igla, 2.6, k)} />
          <line x1={x} y1={y} x2={x - 18} y2={y - 52} {...linia(on, D.igla, 2.6, k)} />
          <line x1={x} y1={y} x2={x + 46} y2={y - 22} {...linia(on, D.igla, 2.6, k)} />
          <line x1={x} y1={y} x2={x + 50} y2={y - 8} {...linia(on, D.igla, 2.6, k)} />
        </g>
      ))}
      <Szyszka x={246} y={96} rx={22} ry={36} rot={-10} hl={hl} k={k} />
    </g>
  );
}

function Swierk({ hl, k }: RysProps) {
  const on = hl.has("igly");
  return (
    <g>
      <Galazka x0={16} y0={150} x1={176} y1={60} k={k} />
      {punkty(16, 150, 176, 60, 18).flatMap(([x, y], i) =>
        [-60, -25, 25, 60, 120, 160].map((a, j) => {
          const r = ((a + i * 7) * Math.PI) / 180;
          return <line key={`${i}-${j}`} x1={x} y1={y} x2={x + 16 * Math.cos(r)} y2={y - 16 * Math.sin(r)} {...linia(on, D.igla, 2.4, k)} />;
        }),
      )}
      <line x1={238} y1={14} x2={238} y2={30} stroke={D.galazka} strokeWidth={3 * k} />
      <Szyszka x={238} y={92} rx={17} ry={62} hl={hl} k={k} />
    </g>
  );
}

function IglaPlaska({ x, y, rot, dl, hl, k, kolor, wcieta }: { x: number; y: number; rot: number; dl: number; hl: ReadonlySet<string>; k: number; kolor: string; wcieta: boolean }) {
  const tip = wcieta ? `L ${dl} -1.6 L ${dl - 2.5} 0 L ${dl} 1.6` : `L ${dl + 4} 0`;
  return <path transform={`translate(${x} ${y}) rotate(${rot})`} d={`M 0 -3 L ${dl - 2} -3.2 ${tip} L ${dl - 2} 3.2 L 0 3 Z`} {...obrys(hl.has("igly"), kolor, k, 0.95)} strokeWidth={(hl.has("igly") ? 2.4 : 0.8) * k} />;
}

/** Igła odwrócona spodem do góry (powiększona) – cecha „spod”. */
function SpodIgly({ paski, hl, k }: { paski: boolean; hl: ReadonlySet<string>; k: number }) {
  const on = hl.has("spod");
  return (
    <g transform="translate(150 170)">
      <path d={paski ? "M 0 -7 L 100 -7 L 108 -2.5 L 103 0 L 108 2.5 L 100 7 L 0 7 Z" : "M 0 -7 L 100 -7 L 114 0 L 100 7 L 0 7 Z"} fill={paski ? D.igla : "#a3c977"} fillOpacity={0.95} stroke={on ? HL : KRESKA} strokeWidth={(on ? 3.2 : 1.2) * k} />
      {paski && (
        <>
          <line x1={6} y1={-3} x2={96} y2={-3} stroke="#eef2ea" strokeWidth={2.4 * k} />
          <line x1={6} y1={3} x2={96} y2={3} stroke="#eef2ea" strokeWidth={2.4 * k} />
        </>
      )}
    </g>
  );
}

function Jodla({ hl, k }: RysProps) {
  return (
    <g>
      <Galazka x0={16} y0={120} x1={176} y1={86} k={k} />
      {punkty(16, 120, 176, 86, 14).flatMap(([x, y], i) => [
        <IglaPlaska key={`a${i}`} x={x} y={y} rot={-80} dl={26} hl={hl} k={k} kolor={D.igla} wcieta />,
        <IglaPlaska key={`b${i}`} x={x} y={y} rot={100} dl={26} hl={hl} k={k} kolor={D.igla} wcieta />,
      ])}
      <Galazka x0={214} y0={130} x1={276} y1={122} k={k} />
      <Szyszka x={246} y={76} rx={15} ry={42} hl={hl} k={k} kolor="#8a7a5a" />
      <SpodIgly paski hl={hl} k={k} />
    </g>
  );
}

function Modrzew({ hl, k }: RysProps) {
  const on = hl.has("igly");
  return (
    <g>
      <Galazka x0={16} y0={160} x1={180} y1={56} k={k} />
      {punkty(16, 160, 180, 56, 4).map(([x, y], i) => (
        <g key={i}>
          {Array.from({ length: 15 }, (_, j) => {
            const a = ((-10 + j * 13) * Math.PI) / 180;
            return <line key={j} x1={x} y1={y - 4} x2={x + 24 * Math.cos(a)} y2={y - 4 - 24 * Math.sin(a)} {...linia(on, D.iglaJasna, 1.6, k)} />;
          })}
          <circle cx={x} cy={y - 3} r={3.5} fill={D.galazka} />
        </g>
      ))}
      <Galazka x0={206} y0={150} x1={288} y1={132} k={k} />
      <Szyszka x={236} y={124} rx={13} ry={19} hl={hl} k={k} />
      <Szyszka x={270} y={116} rx={12} ry={17} hl={hl} k={k} />
    </g>
  );
}

function Cis({ hl, k }: RysProps) {
  return (
    <g>
      <Galazka x0={16} y0={118} x1={176} y1={84} k={k} />
      {punkty(16, 118, 176, 84, 13).flatMap(([x, y], i) => [
        <IglaPlaska key={`a${i}`} x={x} y={y} rot={-75} dl={28} hl={hl} k={k} kolor="#2f6a3a" wcieta={false} />,
        <IglaPlaska key={`b${i}`} x={x} y={y} rot={105} dl={28} hl={hl} k={k} kolor="#2f6a3a" wcieta={false} />,
      ])}
      {([
        [232, 70],
        [262, 104],
      ] as Pt[]).map(([x, y], i) => (
        <g key={i}>
          <line x1={x} y1={y - 24} x2={x} y2={y - 12} stroke={D.galazka} strokeWidth={2 * k} />
          <path d={`M ${x - 13} ${y - 12} C ${x - 15} ${y + 10}, ${x + 15} ${y + 10}, ${x + 13} ${y - 12} Z`} {...obrys(hl.has("szyszka"), D.czerwony, k, 0.95)} />
          <ellipse cx={x} cy={y - 12} rx={7} ry={5} fill="#3a3028" />
        </g>
      ))}
      <SpodIgly paski={false} hl={hl} k={k} />
    </g>
  );
}

function Jalowiec({ hl, k }: RysProps) {
  const on = hl.has("igly");
  return (
    <g>
      <Galazka x0={16} y0={166} x1={176} y1={44} k={k} />
      {punkty(16, 166, 176, 44, 6).map(([x, y], i) => (
        <g key={i}>
          {[-40, 80, 200].map((a, j) => {
            const r = ((a + i * 20) * Math.PI) / 180;
            return <line key={j} x1={x} y1={y} x2={x + 26 * Math.cos(r)} y2={y - 26 * Math.sin(r)} {...linia(on, "#6f9f86", 2.6, k)} />;
          })}
        </g>
      ))}
      {[
        [226, 80, D.granat],
        [256, 98, D.granat],
        [234, 120, "#7aa36a"],
      ].map(([x, y, c], i) => (
        <circle key={i} cx={x as number} cy={y as number} r={12} {...obrys(hl.has("szyszka"), c as string, k, 0.95)} />
      ))}
    </g>
  );
}

/* ───────────── drzewa liściaste ───────────── */

function Lisc({ pts, hl, k, x, y, rot = 0, s = 1, nerwy }: { pts: Pt[]; hl: ReadonlySet<string>; k: number; x: number; y: number; rot?: number; s?: number; nerwy?: { y0: number; dl: number; n: number; rozp: number } }) {
  const on = hl.has("lisc") || hl.has("brzeg");
  return (
    <g>
      <path d={sciezka(ustaw(pts, x, y, rot, s))} {...obrys(on, D.lisc, k, 0.85)} />
      {nerwy && (
        <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
          <Nerwy x={0} y={nerwy.y0} dl={nerwy.dl} n={nerwy.n} rozp={nerwy.rozp} k={k / s} />
        </g>
      )}
    </g>
  );
}

function Ogonek({ x, y, dl, hl, k }: { x: number; y: number; dl: number; hl: ReadonlySet<string>; k: number }) {
  return <line x1={x} y1={y} x2={x} y2={y + dl} {...linia(hl.has("lisc"), D.liscCiemny, 2.4, k)} />;
}

const DAB = konturDebu();
const KLON = konturKlonu();

function Dab({ hl, k }: RysProps) {
  return (
    <g>
      <Ogonek x={86} y={170} dl={8} hl={hl} k={k} />
      <Lisc pts={DAB} hl={hl} k={k} x={86} y={105} nerwy={{ y0: 62, dl: 122, n: 5, rozp: 22 }} />
      <line x1={196} y1={22} x2={232} y2={92} stroke={D.galazka} strokeWidth={2 * k} />
      {[
        [226, 104],
        [256, 92],
      ].map(([x, y], i) => (
        <g key={i} transform={`translate(${x} ${y}) rotate(${i ? -30 : 10})`}>
          <line x1={0} y1={-14} x2={i ? -18 : 4} y2={-28} stroke={D.galazka} strokeWidth={2 * k} />
          <ellipse cx={0} cy={6} rx={10} ry={17} {...obrys(hl.has("owoc"), D.zoladz, k, 0.95)} />
          <path d="M -12 -2 C -12 -16, 12 -16, 12 -2 Z" fill="#7a6040" stroke={hl.has("owoc") ? HL : KRESKA} strokeWidth={(hl.has("owoc") ? 2.6 : 1.2) * k} />
        </g>
      ))}
      <Kora hl={hl} k={k} rodzaj="dab" />
    </g>
  );
}

function Klon({ hl, k }: RysProps) {
  return (
    <g>
      <line x1={86} y1={132} x2={86} y2={186} {...linia(hl.has("lisc"), D.liscCiemny, 2.4, k)} />
      <Lisc pts={KLON} hl={hl} k={k} x={86} y={132} s={1.15} />
      {[-100, -50, 0, 50, 100].map((a) => {
        const r = (a * Math.PI) / 180;
        return <line key={a} x1={86} y1={132} x2={86 + 58 * Math.sin(r)} y2={132 - 58 * Math.cos(r)} stroke={D.nerw} strokeWidth={1.2 * k} />;
      })}
      <g transform="translate(250 92)">
        {[-1, 1].map((s) => (
          <g key={s}>
            <path d={`M 0 0 C ${s * 18} -18, ${s * 44} -14, ${s * 50} -2 C ${s * 40} 8, ${s * 16} 8, 0 0 Z`} {...obrys(hl.has("owoc"), D.skrzydlak, k, 0.9)} />
            <circle cx={s * 6} cy={0} r={7} {...obrys(hl.has("owoc"), "#b39a62", k, 0.95)} />
          </g>
        ))}
        <line x1={0} y1={0} x2={0} y2={-26} stroke={D.galazka} strokeWidth={1.6 * k} />
      </g>
      <Kora hl={hl} k={k} rodzaj="klon" />
    </g>
  );
}

function Lipa({ hl, k }: RysProps) {
  return (
    <g>
      <Ogonek x={88} y={140} dl={36} hl={hl} k={k} />
      <Lisc pts={KONTUR_LIPY} hl={hl} k={k} x={88} y={110} s={1.15} nerwy={{ y0: 26, dl: 86, n: 4, rozp: 32 }} />
      <path d="M 214 22 C 226 50, 240 90, 236 128 C 232 132, 226 132, 224 126 C 222 92, 216 52, 214 22 Z" {...obrys(hl.has("owoc"), D.skrzydlak, k, 0.8)} />
      <path d="M 220 58 C 236 70, 252 80, 262 100" fill="none" stroke={D.galazka} strokeWidth={1.6 * k} />
      {([
        [254, 112],
        [268, 110],
        [262, 124],
      ] as Pt[]).map(([x, y], i) => (
        <g key={i}>
          <line x1={262} y1={100} x2={x} y2={y - 6} stroke={D.galazka} strokeWidth={1.2 * k} />
          <circle cx={x} cy={y} r={6} {...obrys(hl.has("owoc"), "#9a8a5a", k, 0.95)} />
        </g>
      ))}
      <Kora hl={hl} k={k} rodzaj="lipa" />
    </g>
  );
}

function Brzoza({ hl, k }: RysProps) {
  return (
    <g>
      <Ogonek x={84} y={159} dl={22} hl={hl} k={k} />
      <Lisc pts={KONTUR_BRZOZY} hl={hl} k={k} x={84} y={116} s={1.35} nerwy={{ y0: 32, dl: 92, n: 5, rozp: 28 }} />
      <line x1={226} y1={14} x2={232} y2={32} stroke={D.galazka} strokeWidth={1.6 * k} />
      <rect x={224} y={30} width={16} height={74} rx={8} {...obrys(hl.has("owoc"), "#a89060", k, 0.9)} />
      {[
        [266, 52],
        [270, 92],
      ].map(([x, y], i) => (
        <g key={i} transform={`translate(${x} ${y})`}>
          <path d="M -14 0 C -14 -10, -4 -8, 0 -2 C 4 -8, 14 -10, 14 0 C 14 8, 4 6, 0 2 C -4 6, -14 8, -14 0 Z" {...obrys(hl.has("owoc"), D.skrzydlak, k, 0.85)} />
          <ellipse cx={0} cy={0} rx={3} ry={5} fill="#6f5334" />
        </g>
      ))}
      <Kora hl={hl} k={k} rodzaj="brzoza" />
    </g>
  );
}

function Buk({ hl, k }: RysProps) {
  const pts = ustaw(KONTUR_BUKU, 84, 104, 0, 1.25);
  return (
    <g>
      <Ogonek x={84} y={156} dl={14} hl={hl} k={k} />
      <Lisc pts={KONTUR_BUKU} hl={hl} k={k} x={84} y={104} s={1.25} />
      <line x1={84} y1={156} x2={84} y2={24} stroke={D.nerw} strokeWidth={1.6 * k} />
      {[0, 1, 2, 3, 4, 5, 6].map((i) => {
        const y = 140 - i * 15;
        const w = 40 * Math.sin(Math.PI * (0.15 + i * 0.12));
        return (
          <g key={i}>
            <line x1={84} y1={y} x2={84 + w} y2={y - 14} stroke={D.nerw} strokeWidth={1 * k} />
            <line x1={84} y1={y} x2={84 - w} y2={y - 14} stroke={D.nerw} strokeWidth={1 * k} />
          </g>
        );
      })}
      {pts
        .filter((_, i) => i % 3 === 0)
        .map(([x, y], i) => (
          <line key={i} x1={x} y1={y} x2={x + (x > 84 ? 4 : -4)} y2={y - 2} stroke={hl.has("brzeg") ? HL : "#d9e8c6"} strokeWidth={1 * k} />
        ))}
      <g transform="translate(248 82)">
        {[-55, -15, 25, 65].map((a) => (
          <path key={a} transform={`rotate(${a})`} d="M -6 0 L 0 -40 L 6 0 Z" {...obrys(hl.has("owoc"), "#8a6a45", k, 0.9)} />
        ))}
        {[-1, 1].map((s) => (
          <path key={s} d={`M ${s * 3} 0 L ${s * 11} -26 L ${s * 19} 0 Z`} {...obrys(hl.has("owoc"), "#5a3d24", k, 0.95)} />
        ))}
        <line x1={0} y1={0} x2={0} y2={30} stroke={D.galazka} strokeWidth={2 * k} />
      </g>
      <Kora hl={hl} k={k} rodzaj="buk" />
    </g>
  );
}

function Olcha({ hl, k }: RysProps) {
  return (
    <g>
      <Ogonek x={86} y={152} dl={18} hl={hl} k={k} />
      <Lisc pts={KONTUR_OLCHY} hl={hl} k={k} x={86} y={112} s={1.3} nerwy={{ y0: 30, dl: 78, n: 5, rozp: 34 }} />
      <path d="M 220 30 L 238 40 L 260 36" fill="none" stroke={D.galazka} strokeWidth={1.6 * k} />
      {([
        [222, 62],
        [244, 70],
        [266, 62],
      ] as Pt[]).map(([x, y], i) => (
        <g key={i}>
          <line x1={x} y1={y - 14} x2={i === 1 ? 238 : i ? 260 : 220} y2={i === 1 ? 40 : 36} stroke={D.galazka} strokeWidth={1.2 * k} />
          <Szyszka x={x} y={y} rx={8} ry={13} hl={new Set(hl.has("owoc") ? ["szyszka"] : [])} k={k} kolor="#5a4030" />
        </g>
      ))}
      <Kora hl={hl} k={k} rodzaj="olcha" />
    </g>
  );
}

const LISTEK_K = listek(60, 22, true);
const LISTEK_J = listek(42, 12);

function Kasztanowiec({ hl, k }: RysProps) {
  return (
    <g>
      <line x1={88} y1={118} x2={88} y2={192} {...linia(hl.has("lisc"), D.liscCiemny, 2.4, k)} />
      {[
        [-78, 0.6],
        [-52, 0.8],
        [-26, 0.95],
        [0, 1.05],
        [26, 0.95],
        [52, 0.8],
        [78, 0.6],
      ].map(([a, s]) => (
        <Lisc key={a} pts={LISTEK_K} hl={hl} k={k} x={88} y={118} rot={a} s={(s as number) * 1.45} />
      ))}
      <g transform="translate(250 92)">
        <circle cx={0} cy={0} r={30} {...obrys(hl.has("owoc"), "#8fb06a", k, 0.85)} />
        {Array.from({ length: 14 }, (_, i) => {
          const a = (i / 14) * Math.PI * 2;
          return <line key={i} x1={30 * Math.cos(a)} y1={30 * Math.sin(a)} x2={38 * Math.cos(a)} y2={38 * Math.sin(a)} stroke="#6f8f4a" strokeWidth={1.6 * k} />;
        })}
        <path d="M -20 -10 L 0 6 L 20 -10" fill="none" stroke="#2e2a24" strokeWidth={2 * k} />
        <circle cx={0} cy={-4} r={15} fill="#6b3a22" />
        <ellipse cx={2} cy={4} rx={8} ry={5} fill="#c8b48a" />
      </g>
      <Kora hl={hl} k={k} rodzaj="kasztanowiec" />
    </g>
  );
}

function Jesion({ hl, k }: RysProps) {
  return (
    <g>
      <line x1={88} y1={22} x2={88} y2={192} {...linia(hl.has("lisc"), D.liscCiemny, 2.4, k)} />
      {[46, 80, 114, 148].flatMap((y) => [
        <Lisc key={`l${y}`} pts={LISTEK_J} hl={hl} k={k} x={88} y={y} rot={-72} s={1.1} />,
        <Lisc key={`p${y}`} pts={LISTEK_J} hl={hl} k={k} x={88} y={y} rot={72} s={1.1} />,
      ])}
      <Lisc pts={LISTEK_J} hl={hl} k={k} x={88} y={26} s={1.1} />
      <path d="M 216 26 L 244 40 L 268 30" fill="none" stroke={D.galazka} strokeWidth={1.6 * k} />
      {[
        [226, -8],
        [242, 4],
        [258, -6],
        [272, 8],
      ].map(([x, r], i) => (
        <g key={i} transform={`translate(${x} ${44 + (i % 2) * 6}) rotate(${r})`}>
          <path d="M 0 0 C 8 10, 8 50, 0 64 C -8 50, -8 10, 0 0 Z" {...obrys(hl.has("owoc"), D.skrzydlak, k, 0.85)} />
          <ellipse cx={0} cy={50} rx={3} ry={9} fill="#8a6a45" />
        </g>
      ))}
      <Kora hl={hl} k={k} rodzaj="jesion" />
    </g>
  );
}

/* ───────────── dane kluczy ───────────── */

const IGLASTE: KluczDane = {
  start: "igly",
  pytania: {
    igly: {
      tekst: ["Jak wyrastają igły", "na gałązce?"],
      cechy: ["igly"],
      odp: [
        { id: "peczki", label: "pęczkami po wiele", etap: "pęczki", dalej: "=modrzew" },
        { id: "po-dwie", label: "po dwie razem", etap: "po dwie", dalej: "=sosna" },
        { id: "po-trzy", label: "po trzy w okółku", etap: "po trzy", dalej: "=jalowiec" },
        { id: "pojedynczo", label: "pojedynczo", etap: "pojedynczo", dalej: "ksztalt" },
      ],
    },
    ksztalt: {
      tekst: ["Jaka jest igła?"],
      cechy: ["igly"],
      odp: [
        { id: "kluje", label: "sztywna, kłująca, sterczy dookoła", etap: "kłująca", dalej: "=swierk" },
        { id: "plaska", label: "płaska, miękka, w dwóch rzędach", etap: "płaska", dalej: "spod" },
      ],
    },
    spod: {
      tekst: ["Jak wygląda igła od spodu?"],
      cechy: ["spod"],
      odp: [
        { id: "paski", label: "dwa białe paski, koniec wcięty", etap: "białe paski", dalej: "=jodla" },
        { id: "bez-paskow", label: "jasnozielona, bez pasków, ostra", etap: "bez pasków", dalej: "=cis" },
      ],
    },
  },
  wyniki: {
    sosna: {
      nazwa: "Sosna zwyczajna",
      podpis: "najczęstsze drzewo polskich lasów",
      cechy: ["igły po dwie, długie (4–7 cm)", "kora w górnej części rdzawa, łuszcząca się", "szyszki 3–7 cm, dojrzewają dwa lata"],
      dopisek: "Rośnie nawet na suchej, piaszczystej glebie.",
      hl: ["igly", "szyszka"],
    },
    swierk: {
      nazwa: "Świerk pospolity",
      podpis: "drzewo o koronie w kształcie stożka",
      cechy: ["igły pojedyncze, kłujące, czworograniaste", "szyszki zwisają i spadają w całości", "kora cienka, czerwonobrązowa"],
      dopisek: "Rośnie głównie w górach i na północnym wschodzie.",
      hl: ["igly", "szyszka"],
    },
    jodla: {
      nazwa: "Jodła pospolita",
      podpis: "igły płaskie, od spodu dwa białe paski",
      cechy: ["igły płaskie, na końcu wcięte", "szyszki stoją i rozpadają się na gałęzi", "kora gładka, jasnoszara"],
      dopisek: "Rośnie głównie w górach i na wyżynach.",
      hl: ["spod", "szyszka"],
    },
    modrzew: {
      nazwa: "Modrzew europejski",
      podpis: "igły w pęczkach, opadają na zimę",
      cechy: ["miękkie igły w pęczkach po kilkadziesiąt", "jesienią żółknie i zrzuca igły", "małe, jajowate szyszki stoją na gałązkach"],
      dopisek: "Jedyne nasze drzewo iglaste bez igieł zimą.",
      hl: ["igly", "szyszka"],
    },
    cis: {
      nazwa: "Cis pospolity",
      podpis: "drzewo albo krzew – pod ochroną",
      cechy: ["igły płaskie, od spodu jasnozielone", "nie ma szyszek – nasiona w czerwonej osnówce", "igły i nasiona są trujące"],
      dopisek: "Rośnie bardzo wolno i żyje setki lat.",
      hl: ["spod", "szyszka"],
    },
    jalowiec: {
      nazwa: "Jałowiec pospolity",
      podpis: "zwykle krzew, rzadko niskie drzewo",
      cechy: ["igły kłujące, po trzy w okółkach", "szyszkojagody – granatowe kulki", "rośnie na piaskach i wrzosowiskach"],
      dopisek: "Szyszkojagody to znana przyprawa.",
      hl: ["igly", "szyszka"],
    },
  },
  okazy: [
    { id: "sosna", nazwa: "sosna", pelna: "sosna zwyczajna", wynik: "sosna", Rys: Sosna },
    { id: "swierk", nazwa: "świerk", pelna: "świerk pospolity", wynik: "swierk", Rys: Swierk },
    { id: "jodla", nazwa: "jodła", pelna: "jodła pospolita", wynik: "jodla", Rys: Jodla },
    { id: "modrzew", nazwa: "modrzew", pelna: "modrzew europejski", wynik: "modrzew", Rys: Modrzew },
    { id: "cis", nazwa: "cis", pelna: "cis pospolity", wynik: "cis", Rys: Cis },
    { id: "jalowiec", nazwa: "jałowiec", pelna: "jałowiec pospolity", wynik: "jalowiec", Rys: Jalowiec },
  ],
};

const LISCIASTE: KluczDane = {
  start: "zlozony",
  pytania: {
    zlozony: {
      tekst: ["Czy liść składa się", "z wielu listków?"],
      cechy: ["lisc"],
      odp: [
        { id: "zlozony", label: "tak – liść złożony", etap: "złożony", dalej: "uklad" },
        { id: "pojedynczy", label: "nie – jedna blaszka liściowa", etap: "pojedynczy", dalej: "klapy" },
      ],
    },
    uklad: {
      tekst: ["Jak ułożone są listki?"],
      cechy: ["lisc"],
      odp: [
        { id: "dlon", label: "z jednego miejsca – jak palce dłoni", etap: "dłoniasty", dalej: "=kasztanowiec" },
        { id: "pioro", label: "po obu stronach osi – jak pióro", etap: "pierzasty", dalej: "=jesion" },
      ],
    },
    klapy: {
      tekst: ["Czy blaszka liścia", "jest podzielona na klapy?"],
      cechy: ["brzeg"],
      odp: [
        { id: "klapy", label: "tak – ma klapy", etap: "klapy", dalej: "jakie-klapy" },
        { id: "cala", label: "nie – blaszka niepodzielona", etap: "bez klap", dalej: "ksztalt" },
      ],
    },
    "jakie-klapy": {
      tekst: ["Jakie są klapy liścia?"],
      cechy: ["brzeg"],
      odp: [
        { id: "oble", label: "zaokrąglone, ogonek bardzo krótki", etap: "zaokrąglone", dalej: "=dab" },
        { id: "ostre", label: "z ostrymi ząbkami, ogonek długi", etap: "ostre", dalej: "=klon" },
      ],
    },
    ksztalt: {
      tekst: ["Jaki kształt ma blaszka?"],
      cechy: ["lisc"],
      odp: [
        { id: "serce", label: "sercowaty", etap: "sercowaty", dalej: "=lipa" },
        { id: "trojkat", label: "trójkątny, ząbkowany", etap: "trójkątny", dalej: "=brzoza" },
        { id: "jajo", label: "jajowaty, gładki brzeg", etap: "jajowaty", dalej: "=buk" },
        { id: "okragly", label: "okrągły, wcięty szczyt", etap: "okrągły", dalej: "=olcha" },
      ],
    },
  },
  wyniki: {
    dab: {
      nazwa: "Dąb szypułkowy",
      podpis: "może żyć kilkaset lat",
      cechy: ["liście z zaokrąglonymi klapami", "żołędzie na długiej szypułce", "kora gruba, głęboko spękana"],
      dopisek: "Żołędzie jedzą sójki, dziki i wiewiórki.",
      hl: ["brzeg", "owoc", "kora"],
    },
    klon: {
      nazwa: "Klon zwyczajny",
      podpis: "liście z ostrymi klapami",
      cechy: ["pięć klap zakończonych ostrymi ząbkami", "owoc: dwa skrzydlaki rozchylone szeroko", "ogonek liścia z mlecznym sokiem"],
      dopisek: "Jesienią liście żółkną i czerwienieją.",
      hl: ["brzeg", "owoc"],
    },
    lipa: {
      nazwa: "Lipa drobnolistna",
      podpis: "liście sercowate",
      cechy: ["liść sercowaty, drobno ząbkowany", "orzeszki zwisają spod jasnego skrzydełka", "pachnące kwiaty – lipowy miód"],
      dopisek: "Kwitnie w lipcu – stąd nazwa miesiąca.",
      hl: ["lisc", "owoc"],
    },
    brzoza: {
      nazwa: "Brzoza brodawkowata",
      podpis: "biała kora",
      cechy: ["liść trójkątny, podwójnie ząbkowany", "kora biała, u dołu czarno spękana", "owocki ze skrzydełkami w kotkach"],
      dopisek: "Pierwsza zarasta porzucone pola.",
      hl: ["lisc", "kora", "owoc"],
    },
    buk: {
      nazwa: "Buk zwyczajny",
      podpis: "gładka, szara kora",
      cechy: ["liść jajowaty, brzeg gładki z rzęskami", "orzeszki (bukiew) w kolczastej okrywie", "kora gładka, srebrzystoszara"],
      dopisek: "Tworzy cieniste lasy – buczyny.",
      hl: ["lisc", "owoc", "kora"],
    },
    olcha: {
      nazwa: "Olcha czarna",
      podpis: "drzewo brzegów wód",
      cechy: ["liść okrągły, na szczycie wcięty", "owoce w drewniejących „szyszeczkach”", "rośnie nad wodą, na mokrej glebie"],
      dopisek: "„Szyszeczki” wiszą na gałęziach całą zimę.",
      hl: ["lisc", "owoc"],
    },
    jesion: {
      nazwa: "Jesion wyniosły",
      podpis: "liść pierzasty",
      cechy: ["liść złożony z 7–13 listków", "owoce – pojedyncze skrzydlaki w pękach", "zimą czarne pąki"],
      dopisek: "Rośnie w wilgotnych lasach i nad rzekami.",
      hl: ["lisc", "owoc"],
    },
    kasztanowiec: {
      nazwa: "Kasztanowiec zwyczajny",
      podpis: "drzewo obce – pochodzi z Bałkanów",
      cechy: ["liść dłoniasty z 5–7 listków", "kolczasta torebka z kasztanami", "sadzony w parkach i przy ulicach"],
      dopisek: "Kasztany są trujące dla ludzi – nie jedz ich.",
      hl: ["lisc", "owoc"],
    },
  },
  okazy: [
    { id: "dab", nazwa: "dąb", pelna: "dąb szypułkowy", wynik: "dab", Rys: Dab },
    { id: "klon", nazwa: "klon", pelna: "klon zwyczajny", wynik: "klon", Rys: Klon },
    { id: "lipa", nazwa: "lipa", pelna: "lipa drobnolistna", wynik: "lipa", Rys: Lipa },
    { id: "brzoza", nazwa: "brzoza", pelna: "brzoza brodawkowata", wynik: "brzoza", Rys: Brzoza },
    { id: "buk", nazwa: "buk", pelna: "buk zwyczajny", wynik: "buk", Rys: Buk },
    { id: "olcha", nazwa: "olcha", pelna: "olcha czarna", wynik: "olcha", Rys: Olcha },
    { id: "jesion", nazwa: "jesion", pelna: "jesion wyniosły", wynik: "jesion", Rys: Jesion },
    { id: "kasztanowiec", nazwa: "kasztanowiec", pelna: "kasztanowiec", wynik: "kasztanowiec", Rys: Kasztanowiec },
  ],
};

/* ───────────── widok „formy” ───────────── */

const Z = 410;

function Napis({ x, y, children, size = 22, color = B.text, weight = 400 }: { x: number; y: number; children: string; size?: number; color?: string; weight?: number }) {
  return (
    <text x={x} y={y} textAnchor="middle" fontSize={size} fill={color} fontWeight={weight} fontFamily={FONT} pointerEvents="none">
      {children}
    </text>
  );
}

function Formy() {
  const drewno = !!useSceneValue("drewno", false);
  const BRAZ = drewno ? HL : "#8a6a45";
  const ZIEL = "#6fae5c";
  const kol = [75, 225, 375, 525];
  const podpisy: { id: string; nazwa: [string, string?]; przyklad: string; wys: string }[] = [
    { id: "zielna", nazwa: ["roślina", "zielna"], przyklad: "mniszek", wys: "ok. 0,3 m" },
    { id: "krzewinka", nazwa: ["krzewinka"], przyklad: "borówka", wys: "do ok. 0,5 m" },
    { id: "krzew", nazwa: ["krzew"], przyklad: "leszczyna", wys: "2–6 m" },
    { id: "drzewo", nazwa: ["drzewo"], przyklad: "dąb", wys: "do ok. 30 m" },
  ];
  return (
    <SvgStage viewBox="0 0 600 600" role="img" aria-label="Cztery formy roślin okrytonasiennych: roślina zielna, krzewinka, krzew i drzewo.">
      <line x1={8} y1={Z} x2={592} y2={Z} stroke="#6a5540" strokeWidth={3} />
      <SvgPart id="zielna" anchor={[75, 300]}>
        <rect x={6} y={120} width={138} height={300} fill="transparent" />
        {[-1, 1].map((s) => (
          <path key={s} d={`M 75 ${Z} C ${75 + s * 20} ${Z - 6}, ${75 + s * 44} ${Z - 20}, ${75 + s * 56} ${Z - 14} C ${75 + s * 40} ${Z - 2}, ${75 + s * 20} ${Z}, 75 ${Z} Z`} fill={ZIEL} fillOpacity={0.85} />
        ))}
        <path d={`M 75 ${Z} C 72 ${Z - 50}, 82 ${Z - 80}, 80 ${Z - 110}`} fill="none" stroke={ZIEL} strokeWidth={4} />
        <circle cx={80} cy={Z - 118} r={14} fill={B.sun} />
        <path d={`M 76 ${Z} q -6 18 -2 40 M 74 ${Z + 20} l -8 10 M 76 ${Z + 28} l 8 8`} fill="none" stroke="#c9b08a" strokeWidth={2} />
      </SvgPart>
      <SvgPart id="krzewinka" anchor={[225, 300]}>
        <rect x={156} y={120} width={138} height={300} fill="transparent" />
        {[-30, -14, 0, 16, 30].map((dx, i) => (
          <path key={i} d={`M ${225 + dx * 0.2} ${Z} C ${225 + dx * 0.6} ${Z - 30}, ${225 + dx} ${Z - 50}, ${225 + dx * 1.4} ${Z - 70 - (i % 2) * 14}`} fill="none" stroke={BRAZ} strokeWidth={3.2} />
        ))}
        {Array.from({ length: 14 }, (_, i) => {
          const x = 225 + ((i % 7) - 3) * 13;
          const y = Z - 34 - Math.floor(i / 7) * 32 - (i % 3) * 6;
          return <ellipse key={i} cx={x} cy={y} rx={6} ry={3.5} fill={ZIEL} transform={`rotate(${i * 25} ${x} ${y})`} />;
        })}
        {[
          [212, Z - 46],
          [240, Z - 58],
          [228, Z - 30],
        ].map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r={5} fill="#3a3f7a" />
        ))}
      </SvgPart>
      <SvgPart id="krzew" anchor={[375, 220]}>
        <rect x={306} y={120} width={138} height={300} fill="transparent" />
        {[-44, -24, -6, 12, 30, 48].map((dx, i) => (
          <path key={i} d={`M ${375 + dx * 0.15} ${Z} C ${375 + dx * 0.4} ${Z - 80}, ${375 + dx * 0.9} ${Z - 150}, ${375 + dx * 1.2} ${Z - 210 + (i % 3) * 18}`} fill="none" stroke={BRAZ} strokeWidth={4} />
        ))}
        {Array.from({ length: 26 }, (_, i) => {
          const x = 375 + ((i % 9) - 4) * 15 + (i % 2) * 6;
          const y = Z - 120 - Math.floor(i / 9) * 40 - (i % 4) * 8;
          return <ellipse key={i} cx={x} cy={y} rx={10} ry={7} fill={ZIEL} fillOpacity={0.9} />;
        })}
      </SvgPart>
      <SvgPart id="drzewo" anchor={[525, 150]}>
        <rect x={456} y={100} width={140} height={320} fill="transparent" />
        <path d={`M 514 ${Z} L 518 ${Z - 150} L 532 ${Z - 150} L 536 ${Z} Z`} fill={BRAZ} />
        <path d={`M 522 ${Z - 140} L 492 ${Z - 200} M 528 ${Z - 140} L 560 ${Z - 196}`} stroke={BRAZ} strokeWidth={6} strokeLinecap="round" />
        {[
          [525, Z - 250, 52],
          [488, Z - 206, 40],
          [562, Z - 206, 40],
          [505, Z - 280, 34],
          [548, Z - 276, 36],
        ].map(([x, y, r], i) => (
          <circle key={i} cx={x} cy={y} r={r} fill={ZIEL} fillOpacity={0.85} />
        ))}
      </SvgPart>
      {podpisy.map((p, i) => (
        <g key={p.id}>
          <Napis x={kol[i]!} y={452} weight={700}>
            {p.nazwa[0]}
          </Napis>
          {p.nazwa[1] && (
            <Napis x={kol[i]!} y={478} weight={700}>
              {p.nazwa[1]}
            </Napis>
          )}
          <Napis x={kol[i]!} y={p.nazwa[1] ? 506 : 480} color={B.muted} size={21}>
            {p.przyklad}
          </Napis>
          <Napis x={kol[i]!} y={p.nazwa[1] ? 532 : 506} color={B.muted} size={21}>
            {p.wys}
          </Napis>
        </g>
      ))}
      <g pointerEvents="none">
        <rect x={110} y={556} width={18} height={18} rx={4} fill={BRAZ} />
        <text x={136} y={571} fontSize={21} fill={B.muted} fontFamily={FONT}>
          zdrewniałe pędy
        </text>
        <rect x={320} y={556} width={18} height={18} rx={4} fill={ZIEL} />
        <text x={346} y={571} fontSize={21} fill={B.muted} fontFamily={FONT}>
          zielone, miękkie pędy
        </text>
      </g>
      <text x={300} y={40} textAnchor="middle" fontSize={21} fill={B.dim} fontFamily={FONT} pointerEvents="none">
        rysunki nie w skali
      </text>
    </SvgStage>
  );
}

export default function DrzewaRodzime() {
  const widok = useSceneValue<string>("widok", "klucz");
  const grupa = useSceneValue<string>("grupa", "iglaste");
  if (widok === "formy") return <Formy />;
  const dane = grupa === "lisciaste" ? LISCIASTE : IGLASTE;
  return <Klucz dane={dane} reset={grupa} />;
}
