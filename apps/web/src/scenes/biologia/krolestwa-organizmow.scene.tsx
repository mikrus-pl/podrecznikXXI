// zespół: b5
/**
 * Pięć królestw – klucz do przyporządkowania organizmu do królestwa (2D, SVG). Silnik klucza i układ planszy:
 * `krolestwa-organizmow-wspolne.tsx` (jak w `biologia/klucz-zwierzat`).
 *
 * Klucz pyta o cechy widoczne pod mikroskopem i w budowie, po kolei:
 *   jadro        – czy komórki mają jądro?            nie → bakterie;            tak → odzywianie
 *   odzywianie   – czy mają chloroplasty (samożywne)? tak → ile-samozywny;      nie → sciana
 *   ile-samozywny – ile komórek?                      wiele → rośliny;           jedna → protisty
 *   sciana       – czy komórki mają ścianę?           tak (z chityną) → grzyby;  nie → ile-cudzozywny
 *   ile-cudzozywny – ile komórek?                     wiele → zwierzęta;         jedna → protisty
 * To uproszczenie na poziom kl. V: działa dla okazów z lekcji (są też wielokomórkowe protisty, np. niektóre glony).
 *
 * Okazy: bakterie z jogurtu, sinica, pantofelek, euglena, drożdże, borowik, mech, biedronka. Organizmy mikroskopijne
 * narysowano tak, jak wyglądają pod mikroskopem; przy dużych (borowik, mech, biedronka) kółko „pod lupą” pokazuje
 * ich komórki. Kolory i proporcje umowne. Cechy podświetlane na rysunkach: "jadro" (jądro, u bakterii – DNA bez
 * jądra), "chloroplasty", "sciana" (ściana komórkowa), "komorki" (obrys komórki albo całego organizmu).
 *
 * Elementy (id → YAML `parts`): "okaz", "pytanie", "wynik".
 * Stan (`params` / `state` / `controls`):
 *   okaz    ("auto") – "auto" | "jogurt" | "sinica" | "pantofelek" | "euglena" | "drozdze" | "borowik" | "mech" | "biedronka",
 *   sciezka ("")     – odpowiedzi z kroku przewodnika, np. "z-jadrem/cudzozywny"; identyfikatory odpowiedzi:
 *                      bez-jadra, z-jadrem, samozywny, cudzozywny, wiele-s, jedna-s, sciana-tak, sciana-nie, wiele-c, jedna-c.
 */
import type { ReactNode } from "react";
import { B } from "./svg-wspolne";
import { Klucz, linia, obrys, type KluczDane, type RysProps } from "./krolestwa-organizmow-wspolne";

const C = {
  bakteria: "#7fb6e0",
  sinica: "#5fb3a0",
  dna: B.pink,
  jadro: "#9d8cf5",
  chloroplast: "#5fae62",
  protist: "#b7a6e6",
  grzyb: "#d9c39a",
  kapelusz: "#9a6a3f",
  roslina: "#a9d596",
  lodyzka: "#6f9a5a",
  zwierze: "#e3a0a0",
  biedronka: "#d0574e",
  ziemia: "#5b4a3a",
} as const;

/** Kółko „pod lupą” z komórkami dużego organizmu (prawa górna część ramki). */
function Lupa({ k, children, od }: { k: number; children: ReactNode; od: [number, number] }) {
  const cx = 236;
  const cy = 66;
  const r = 56;
  return (
    <g>
      <line x1={od[0]} y1={od[1]} x2={cx - r * 0.72} y2={cy + r * 0.72} stroke={B.line} strokeWidth={2 * k} strokeDasharray={`${5 * k} ${4 * k}`} />
      <circle cx={cx} cy={cy} r={r} fill="rgba(10,10,20,0.55)" stroke={B.muted} strokeWidth={2 * k} />
      <g>{children}</g>
    </g>
  );
}

/** Spiralka DNA (nukleoid bakterii) – na środku w (0, 0). */
function Dna({ l, hl, k }: { l: number; hl: ReadonlySet<string>; k: number }) {
  const s = l / 4;
  return <path d={`M ${-l / 2} 0 q ${s / 2} -7 ${s} 0 t ${s} 0 t ${s} 0 t ${s} 0`} {...linia(hl.has("jadro"), C.dna, 2.4, k)} />;
}

function Paleczka({ x, y, r, l, hl, k, kolor = C.bakteria, w = 30 }: { x: number; y: number; r: number; l: number; hl: ReadonlySet<string>; k: number; kolor?: string; w?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${r})`}>
      <rect x={-l / 2} y={-w / 2} width={l} height={w} rx={w / 2} {...obrys(hl.has("sciana") || hl.has("komorki"), kolor, k, 0.45)} />
      <Dna l={l * 0.55} hl={hl} k={k} />
    </g>
  );
}

function Jogurt({ hl, k }: RysProps) {
  return (
    <g>
      <Paleczka x={88} y={62} r={-18} l={112} hl={hl} k={k} />
      <Paleczka x={206} y={84} r={14} l={104} hl={hl} k={k} />
      <Paleczka x={118} y={142} r={6} l={124} hl={hl} k={k} />
      <Paleczka x={238} y={156} r={-34} l={84} hl={hl} k={k} />
    </g>
  );
}

function Sinica({ hl, k }: RysProps) {
  const komorki = Array.from({ length: 9 }, (_, i) => {
    const x = 34 + i * 29;
    const y = 96 + 26 * Math.sin(i * 0.7);
    return { x, y };
  });
  return (
    <g>
      {komorki.map((c, i) => (
        <g key={i} transform={`translate(${c.x} ${c.y})`}>
          <rect x={-14} y={-17} width={28} height={34} rx={11} {...obrys(hl.has("sciana") || hl.has("komorki"), C.sinica, k, 0.55)} />
          <path d="M -7 0 q 3.5 -5 7 0 t 7 0" {...linia(hl.has("jadro"), C.dna, 2, k)} />
        </g>
      ))}
    </g>
  );
}

function Pantofelek({ hl, k }: RysProps) {
  const rzeski = Array.from({ length: 34 }, (_, i) => {
    const t = (i / 34) * Math.PI * 2;
    const x = 108 * Math.cos(t);
    const y = 40 * Math.sin(t);
    const nx = Math.cos(t) / 108;
    const ny = Math.sin(t) / 40;
    const d = Math.hypot(nx, ny);
    return { x, y, dx: (nx / d) * 9, dy: (ny / d) * 9 };
  });
  return (
    <g transform="translate(150 100) rotate(-10)">
      {rzeski.map((r, i) => (
        <line key={i} x1={r.x} y1={r.y} x2={r.x + r.dx} y2={r.y + r.dy} stroke={B.muted} strokeWidth={1.3 * k} strokeLinecap="round" />
      ))}
      <ellipse cx={0} cy={0} rx={108} ry={40} {...obrys(hl.has("komorki"), C.protist, k, 0.4)} />
      <path d="M 10 -36 C 30 -14, 30 6, 12 16" fill="none" stroke={B.dim} strokeWidth={2 * k} />
      <ellipse cx={-14} cy={2} rx={26} ry={15} {...obrys(hl.has("jadro"), C.jadro, k, 0.85)} />
      <circle cx={18} cy={-8} r={6} {...obrys(hl.has("jadro"), C.jadro, k, 0.85)} />
      <circle cx={-62} cy={-8} r={8} fill={B.sun} fillOpacity={0.35} />
      <circle cx={52} cy={12} r={7} fill={B.sun} fillOpacity={0.35} />
      <circle cx={-48} cy={18} r={6} fill={B.sun} fillOpacity={0.35} />
    </g>
  );
}

function Euglena({ hl, k }: RysProps) {
  const chl = [
    [-70, 2, 12],
    [-46, -14, -20],
    [-40, 16, 25],
    [24, -18, 10],
    [36, 14, -18],
    [58, -2, 30],
    [-14, -22, 0],
  ] as const;
  return (
    <g transform="translate(150 104) rotate(-8)">
      <path d="M 92 0 C 118 -18, 112 -46, 140 -64" fill="none" stroke={B.muted} strokeWidth={2 * k} strokeLinecap="round" />
      <path d="M -122 6 C -92 -32, 30 -46, 92 -8 C 104 0, 104 8, 92 14 C 30 46, -92 36, -122 6 Z" {...obrys(hl.has("komorki"), C.protist, k, 0.35)} />
      {chl.map(([x, y, r], i) => (
        <ellipse key={i} cx={x} cy={y} rx={13} ry={6} transform={`rotate(${r} ${x} ${y})`} {...obrys(hl.has("chloroplasty"), C.chloroplast, k, 0.85)} />
      ))}
      <circle cx={-8} cy={6} r={14} {...obrys(hl.has("jadro"), C.jadro, k, 0.85)} />
      <circle cx={78} cy={-3} r={5} fill="#e0605a" />
    </g>
  );
}

function Drozdz({ x, y, rx, ry, hl, k }: { x: number; y: number; rx: number; ry: number; hl: ReadonlySet<string>; k: number }) {
  const on = hl.has("sciana") || hl.has("komorki");
  return (
    <g transform={`translate(${x} ${y})`}>
      <ellipse cx={0} cy={0} rx={rx} ry={ry} {...obrys(on, C.grzyb, k, 0.5)} strokeWidth={(on ? 4.4 : 3.2) * k} />
      <circle cx={-rx * 0.15} cy={ry * 0.2} r={ry * 0.3} fill="rgba(255,255,255,0.18)" />
      <circle cx={rx * 0.3} cy={-ry * 0.2} r={Math.max(5, ry * 0.24)} {...obrys(hl.has("jadro"), C.jadro, k, 0.85)} />
    </g>
  );
}

function Drozdze({ hl, k }: RysProps) {
  return (
    <g>
      <Drozdz x={84} y={92} rx={44} ry={36} hl={hl} k={k} />
      <Drozdz x={178} y={132} rx={42} ry={34} hl={hl} k={k} />
      <Drozdz x={206} y={58} rx={40} ry={33} hl={hl} k={k} />
      <Drozdz x={258} y={30} rx={18} ry={15} hl={hl} k={k} />
    </g>
  );
}

function Borowik({ hl, k }: RysProps) {
  const cialo = hl.has("komorki");
  return (
    <g>
      <line x1={6} y1={150} x2={180} y2={150} stroke={C.ziemia} strokeWidth={3 * k} />
      {[
        "M 70 152 C 50 168, 30 160, 14 176",
        "M 80 152 C 86 172, 110 170, 126 190",
        "M 74 154 C 66 176, 74 186, 60 196",
        "M 86 152 C 120 160, 140 152, 168 170",
      ].map((d, i) => (
        <path key={i} d={d} {...linia(cialo, "#e8e2d4", 1.8, k)} />
      ))}
      <path d="M 58 150 C 54 120, 60 98, 64 80 L 94 80 C 98 98, 106 120, 100 150 Z" {...obrys(cialo, "#e3d6bd", k, 0.75)} />
      <path d="M 18 86 C 20 40, 136 34, 142 84 C 120 92, 40 94, 18 86 Z" {...obrys(cialo, C.kapelusz, k, 0.85)} />
      <Lupa k={k} od={[150, 168]}>
        {[0, 1, 2].map((i) => (
          <g key={i} transform={`translate(${196 + i * 28} ${70 - i * 6}) rotate(-12)`}>
            <rect x={-14} y={-10} width={28} height={20} rx={5} {...obrys(hl.has("sciana"), C.grzyb, k, 0.55)} strokeWidth={(hl.has("sciana") ? 4 : 2.6) * k} />
            <circle cx={0} cy={0} r={4.5} {...obrys(hl.has("jadro"), C.jadro, k, 0.9)} />
          </g>
        ))}
      </Lupa>
    </g>
  );
}

function Mech({ hl, k }: RysProps) {
  const cialo = hl.has("komorki");
  const lodyzki = [
    { x: 40, h: 62 },
    { x: 66, h: 80 },
    { x: 92, h: 70 },
    { x: 118, h: 58 },
  ];
  return (
    <g>
      <line x1={10} y1={170} x2={160} y2={170} stroke={C.ziemia} strokeWidth={3 * k} />
      {lodyzki.map((l, i) => (
        <g key={i}>
          <line x1={l.x} y1={170} x2={l.x} y2={170 - l.h} {...linia(cialo, C.lodyzka, 2.4, k)} />
          {Array.from({ length: 7 }, (_, j) => {
            const y = 166 - (j + 0.5) * (l.h / 7.5);
            const s = j % 2 ? 1 : -1;
            return <line key={j} x1={l.x} y1={y} x2={l.x + s * 9} y2={y - 6} {...linia(cialo, C.roslina, 2, k)} />;
          })}
        </g>
      ))}
      <path d="M 66 90 C 64 70, 70 56, 68 40" {...linia(false, "#c9a76a", 1.6, k)} />
      <ellipse cx={68} cy={34} rx={5} ry={9} fill="#c9a76a" fillOpacity={0.8} />
      <Lupa k={k} od={[100, 118]}>
        <g transform="translate(236 66) rotate(-8)">
          <rect x={-38} y={-24} width={76} height={48} rx={4} {...obrys(hl.has("sciana"), C.roslina, k, 0.3)} strokeWidth={(hl.has("sciana") ? 4.2 : 3) * k} />
          {[
            [-26, -14],
            [-8, -16],
            [12, -15],
            [28, -10],
            [28, 10],
            [8, 15],
            [-14, 15],
            [-28, 6],
          ].map(([x, y], i) => (
            <ellipse key={i} cx={x} cy={y} rx={6} ry={4} {...obrys(hl.has("chloroplasty"), C.chloroplast, k, 0.9)} />
          ))}
          <circle cx={2} cy={0} r={7} {...obrys(hl.has("jadro"), C.jadro, k, 0.9)} />
        </g>
      </Lupa>
    </g>
  );
}

function Biedronka({ hl, k }: RysProps) {
  const cialo = hl.has("komorki");
  return (
    <g>
      {[-1, 0, 1].flatMap((i) => [
        <path key={`g${i}`} d={`M ${100 + i * 28} 92 l ${-6 + i * 4} -38`} {...linia(cialo, "#2a2630", 3, k)} />,
        <path key={`d${i}`} d={`M ${100 + i * 28} 156 l ${-6 + i * 4} 38`} {...linia(cialo, "#2a2630", 3, k)} />,
      ])}
      <ellipse cx={26} cy={124} rx={18} ry={18} {...obrys(cialo, "#2a2630", k, 0.95)} />
      <ellipse cx={104} cy={124} rx={66} ry={52} {...obrys(cialo, C.biedronka, k, 0.9)} />
      <line x1={40} y1={124} x2={170} y2={124} stroke="#2a2630" strokeWidth={2.4 * k} />
      {[
        [50, 124, 11],
        [80, 100, 10],
        [82, 148, 10],
        [118, 94, 10],
        [120, 154, 10],
        [148, 110, 9],
        [148, 138, 9],
      ].map(([x, y, r], i) => (
        <circle key={i} cx={x} cy={y} r={r} fill="#2a2630" />
      ))}
      <Lupa k={k} od={[156, 92]}>
        <path d="M 202 70 C 200 40, 238 28, 262 44 C 282 58, 276 92, 248 98 C 222 104, 204 92, 202 70 Z" {...obrys(hl.has("komorki"), C.zwierze, k, 0.45)} strokeWidth={(hl.has("komorki") ? 3.4 : 1.4) * k} />
        <circle cx={238} cy={68} r={10} {...obrys(hl.has("jadro"), C.jadro, k, 0.9)} />
      </Lupa>
    </g>
  );
}

const DANE: KluczDane = {
  start: "jadro",
  pytania: {
    jadro: {
      tekst: ["Czy komórki mają", "jądro komórkowe?"],
      cechy: ["jadro"],
      odp: [
        { id: "bez-jadra", label: "nie – DNA leży wprost w cytoplazmie", etap: "bez jądra", dalej: "=bakterie" },
        { id: "z-jadrem", label: "tak – komórki mają jądro", etap: "z jądrem", dalej: "odzywianie" },
      ],
    },
    odzywianie: {
      tekst: ["Czy komórki mają chloroplasty", "(organizm sam wytwarza pokarm)?"],
      cechy: ["chloroplasty"],
      odp: [
        { id: "samozywny", label: "tak – samożywny", etap: "samożywny", dalej: "ile-samozywny" },
        { id: "cudzozywny", label: "nie – cudzożywny", etap: "cudzożywny", dalej: "sciana" },
      ],
    },
    "ile-samozywny": {
      tekst: ["Z ilu komórek się składa?"],
      cechy: ["komorki"],
      odp: [
        { id: "wiele-s", label: "z wielu – ma łodyżki i listki", etap: "wiele komórek", dalej: "=rosliny" },
        { id: "jedna-s", label: "z jednej komórki", etap: "jedna komórka", dalej: "=protisty" },
      ],
    },
    sciana: {
      tekst: ["Czy komórki mają", "ścianę komórkową?"],
      cechy: ["sciana"],
      odp: [
        { id: "sciana-tak", label: "tak – ścianę z chityną", etap: "ściana", dalej: "=grzyby" },
        { id: "sciana-nie", label: "nie – tylko błonę komórkową", etap: "bez ściany", dalej: "ile-cudzozywny" },
      ],
    },
    "ile-cudzozywny": {
      tekst: ["Z ilu komórek się składa?"],
      cechy: ["komorki"],
      odp: [
        { id: "wiele-c", label: "z wielu komórek", etap: "wiele komórek", dalej: "=zwierzeta" },
        { id: "jedna-c", label: "z jednej komórki", etap: "jedna komórka", dalej: "=protisty" },
      ],
    },
  },
  wyniki: {
    bakterie: {
      nazwa: "Bakterie",
      podpis: "komórki bez jądra",
      cechy: ["jedna komórka bez jądra komórkowego", "ściana komórkowa (z mureiną)", "samożywne albo cudzożywne"],
      dopisek: "np. bakterie z jogurtu, sinice, pałeczka okrężnicy",
      hl: ["jadro", "sciana"],
    },
    protisty: {
      nazwa: "Protisty",
      podpis: "zwykle jedna komórka z jądrem",
      cechy: ["najczęściej jedna komórka z jądrem", "samożywne (z chloroplastami) lub cudzożywne", "żyją głównie w wodzie"],
      dopisek: "np. pantofelek, euglena, ameba",
      hl: ["komorki", "jadro"],
    },
    grzyby: {
      nazwa: "Grzyby",
      podpis: "jądro, ściana z chityną, brak chloroplastów",
      cechy: ["komórki z jądrem i ścianą z chityną", "cudzożywne – nie mają chloroplastów", "jedno- lub wielokomórkowe"],
      dopisek: "np. drożdże, pleśnie, borowik, pieczarka",
      hl: ["sciana", "jadro"],
    },
    rosliny: {
      nazwa: "Rośliny",
      podpis: "jądro, chloroplasty, ściana z celulozy",
      cechy: ["wielokomórkowe, ściana komórkowa z celulozy", "chloroplasty – samożywne (fotosynteza)", "nie przemieszczają się"],
      dopisek: "np. mchy, paprocie, sosna, dąb",
      hl: ["chloroplasty", "komorki"],
    },
    zwierzeta: {
      nazwa: "Zwierzęta",
      podpis: "jądro, brak ściany komórkowej",
      cechy: ["wielokomórkowe, komórki bez ściany", "cudzożywne – zjadają inne organizmy", "zwykle aktywnie się poruszają"],
      dopisek: "np. biedronka, dżdżownica, wróbel, człowiek",
      hl: ["sciana", "komorki"],
    },
  },
  okazy: [
    { id: "jogurt", nazwa: "z jogurtu", pelna: "bakterie z jogurtu", wynik: "bakterie", Rys: Jogurt },
    { id: "sinica", nazwa: "sinica", pelna: "sinica (nitka komórek)", wynik: "bakterie", Rys: Sinica },
    { id: "pantofelek", nazwa: "pantofelek", pelna: "pantofelek", wynik: "protisty", Rys: Pantofelek },
    { id: "euglena", nazwa: "euglena", pelna: "euglena zielona", wynik: "protisty", Rys: Euglena },
    { id: "drozdze", nazwa: "drożdże", pelna: "drożdże", wynik: "grzyby", Rys: Drozdze },
    { id: "borowik", nazwa: "borowik", pelna: "borowik szlachetny", wynik: "grzyby", Rys: Borowik },
    { id: "mech", nazwa: "mech", pelna: "mech płonnik", wynik: "rosliny", Rys: Mech },
    { id: "biedronka", nazwa: "biedronka", pelna: "biedronka siedmiokropka", wynik: "zwierzeta", Rys: Biedronka },
  ],
};

export default function KrolestwaOrganizmow() {
  return <Klucz dane={DANE} />;
}
