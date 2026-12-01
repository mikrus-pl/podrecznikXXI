// zespół: b5
/**
 * Klucz do rozpoznawania mchów i paprociowych (paproci, skrzypów, widłaków) – 2D, SVG. Silnik klucza i układ planszy:
 * `krolestwa-organizmow-wspolne.tsx` (jak w `biologia/klucz-zwierzat`).
 *
 * Drzewo klucza (cechy budowy zewnętrznej z lekcji `mchy-paprocie-i-nasienne` i atlasu mchów i paprociowych):
 *   rozmnazanie – kwiaty, szyszki lub nasiona?   tak → roślina nasienna;   nie (tylko zarodnie) → podstawa
 *   podstawa    – korzenie?                       brak (najwyżej chwytniki) → mchy;   korzenie i kłącze → liscie
 *   liscie      – jakie liście?                   duże, pierzaste, z zarodniami od spodu → paprocie;   drobne → lodyga
 *   lodyga      – jaka łodyga?                    członowana z okółkami gałązek → skrzypy;   płożąca, okryta listkami → widłaki
 * Okazy: płonnik pospolity i torfowiec (mchy), narecznica samcza (paproć), skrzyp polny (pęd zielony i wiosenny pęd
 * zarodnionośny), widłak goździsty, konwalia majowa (roślina nasienna – do porównania).
 * Cechy podświetlane na rysunkach: "rozmnazanie" (zarodnie, kłosy, kwiaty), "podstawa" (chwytniki, korzenie, kłącze;
 * u torfowca – dolna część łodyżki bez korzeni), "liscie", "lodyga". Rysunki schematyczne, nie w skali.
 *
 * Elementy (id → YAML `parts`): "okaz", "pytanie", "wynik".
 * Stan (`params` / `state` / `controls`):
 *   okaz    ("auto") – "auto" | "plonnik" | "torfowiec" | "narecznica" | "skrzyp" | "widlak" | "konwalia",
 *   sciezka ("")     – odpowiedzi z kroku przewodnika, np. "zarodnie/korzenie"; identyfikatory odpowiedzi:
 *                      nasiona, zarodnie, bez-korzeni, korzenie, duze, drobne, czlony, ploza.
 */
import { Klucz, linia, obrys, type KluczDane, type RysProps } from "./krolestwa-organizmow-wspolne";
import { R, osLiscia } from "./rosliny-ladowe-wspolne";

type Pt = [number, number];
const ZIEMIA = "#6a5540";
const WODA = "#6fcde6";

function Ziemia({ y, x0 = 14, x1 = 286, k }: { y: number; x0?: number; x1?: number; k: number }) {
  return <line x1={x0} y1={y} x2={x1} y2={y} stroke={ZIEMIA} strokeWidth={3 * k} strokeLinecap="round" />;
}

function Plonnik({ hl, k }: RysProps) {
  const z = 168;
  const lod = [
    { x: 52, h: 66 },
    { x: 76, h: 86 },
    { x: 100, h: 76 },
    { x: 126, h: 92 },
    { x: 152, h: 72 },
    { x: 178, h: 84 },
    { x: 204, h: 62 },
    { x: 228, h: 74 },
  ];
  return (
    <g>
      <Ziemia y={z} k={k} />
      {lod.map((l, i) => (
        <g key={i}>
          {[-7, 0, 7].map((d, j) => (
            <path key={j} d={`M ${l.x} ${z} q ${d * 0.4} 8 ${d} 16`} {...linia(hl.has("podstawa"), R.chwytnik, 1.4, k)} />
          ))}
          <line x1={l.x} y1={z} x2={l.x} y2={z - l.h} {...linia(hl.has("lodyga"), R.zielenCiemna, 3, k)} />
          {Array.from({ length: 8 }, (_, j) => {
            const y = z - 6 - j * (l.h / 8.4);
            const L = j > 5 ? 7 : 10;
            return (
              <g key={j}>
                <line x1={l.x} y1={y} x2={l.x - L} y2={y - L * 0.8} {...linia(hl.has("liscie"), R.zielen, 2.4, k)} />
                <line x1={l.x} y1={y - 3} x2={l.x + L} y2={y - 3 - L * 0.8} {...linia(hl.has("liscie"), R.zielen, 2.4, k)} />
              </g>
            );
          })}
        </g>
      ))}
      {[lod[1]!, lod[5]!].map((l, i) => (
        <g key={i}>
          <line x1={l.x} y1={z - l.h} x2={l.x + 4} y2={z - l.h - 46} {...linia(false, R.drewno, 1.8, k)} />
          <g transform={`translate(${l.x + 5} ${z - l.h - 56}) rotate(12)`}>
            <rect x={-5} y={-11} width={10} height={22} rx={4} {...obrys(hl.has("rozmnazanie"), R.zarodnik, k, 0.9)} />
            <path d="M -5 -9 L 0 -20 L 5 -9 Z" fill={R.drewno} fillOpacity={0.8} />
          </g>
        </g>
      ))}
    </g>
  );
}

function Torfowiec({ hl, k }: RysProps) {
  const pedy = [62, 104, 150, 196, 238];
  return (
    <g>
      <rect x={14} y={150} width={272} height={46} rx={6} fill={WODA} fillOpacity={0.12} />
      <line x1={14} y1={150} x2={286} y2={150} stroke={WODA} strokeOpacity={0.5} strokeWidth={2 * k} />
      {pedy.map((x, i) => {
        const top = 66 + (i % 2) * 12;
        return (
          <g key={i}>
            <line x1={x} y1={196} x2={x} y2={172} {...linia(hl.has("podstawa"), "#8fb27e", 3, k)} />
            <line x1={x} y1={172} x2={x} y2={top} {...linia(hl.has("lodyga"), "#8fb27e", 3, k)} />
            {[0, 1, 2, 3].map((j) => {
              const y = top + 26 + j * 24;
              return (
                <g key={j}>
                  <path d={`M ${x} ${y} q -10 4 -16 18`} {...linia(hl.has("liscie"), "#b9d99b", 2.2, k)} />
                  <path d={`M ${x} ${y} q 10 4 16 18`} {...linia(hl.has("liscie"), "#b9d99b", 2.2, k)} />
                </g>
              );
            })}
            {Array.from({ length: 9 }, (_, j) => {
              const a = (j / 9) * Math.PI * 2;
              return (
                <path
                  key={j}
                  d={`M ${x} ${top} q ${Math.cos(a) * 8} ${Math.sin(a) * 5 - 4} ${Math.cos(a) * 15} ${Math.sin(a) * 9}`}
                  {...linia(hl.has("liscie"), "#b9d99b", 2.4, k)}
                />
              );
            })}
          </g>
        );
      })}
      <line x1={104} y1={78} x2={104} y2={58} {...linia(false, "#d9e8c6", 1.6, k)} />
      <circle cx={104} cy={53} r={6} {...obrys(hl.has("rozmnazanie"), "#5a3d24", k, 0.95)} />
    </g>
  );
}

/** Pierzasty liść: oś i odcinki po obu stronach (jak `LiscPaproci`, ale z podświetleniem). */
function Lisc({ a, c, b, L, hl, k, zarodnie = false }: { a: Pt; c: Pt; b: Pt; L: number; hl: ReadonlySet<string>; k: number; zarodnie?: boolean }) {
  const os = osLiscia(a, c, b, 14);
  const odcinki = [];
  const kropki = [];
  for (let i = 2; i < os.length - 1; i++) {
    const p = os[i]!;
    const q = os[i + 1]!;
    const tl = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1;
    const tx = (q[0] - p[0]) / tl;
    const ty = (q[1] - p[1]) / tl;
    const u = i / os.length;
    const len = L * (1.05 - u * 0.8);
    for (const s of [-1, 1]) {
      const dx = -ty * s * 0.9 + tx * 0.4;
      const dy = tx * s * 0.9 + ty * 0.4;
      odcinki.push(<line key={`${i}${s}`} x1={p[0]} y1={p[1]} x2={p[0] + dx * len} y2={p[1] + dy * len} {...linia(hl.has("liscie"), R.zielen, 5, k)} />);
      if (zarodnie && i % 2 === 0)
        kropki.push(<circle key={`z${i}${s}`} cx={p[0] + dx * len * 0.55} cy={p[1] + dy * len * 0.55} r={2.6} {...obrys(hl.has("rozmnazanie"), "#8a5a2a", k, 1)} strokeWidth={(hl.has("rozmnazanie") ? 2 : 0.6) * k} />);
    }
  }
  return (
    <g>
      {odcinki}
      {kropki}
      <polyline points={os.map((p) => p.join(",")).join(" ")} {...linia(hl.has("liscie"), R.zielenCiemna, 3, k)} />
    </g>
  );
}

function Narecznica({ hl, k }: RysProps) {
  const z = 160;
  return (
    <g>
      <Ziemia y={z} k={k} />
      {([
        [-24, 26],
        [-6, 34],
        [12, 30],
        [26, 24],
      ] as Pt[]).map(([dx, dy], i) => (
        <path key={i} d={`M ${130 + i * 12} ${z + 10} q ${dx * 0.4} ${dy * 0.6} ${dx} ${dy}`} {...linia(hl.has("podstawa"), R.chwytnik, 1.6, k)} />
      ))}
      <ellipse cx={150} cy={z + 9} rx={34} ry={9} {...obrys(hl.has("podstawa"), R.drewno, k, 0.8)} />
      <Lisc a={[140, z]} c={[100, 70]} b={[34, 46]} L={30} hl={hl} k={k} />
      <Lisc a={[146, z]} c={[134, 60]} b={[110, 16]} L={30} hl={hl} k={k} />
      <Lisc a={[156, z]} c={[196, 70]} b={[268, 50]} L={30} hl={hl} k={k} zarodnie />
      <path d={`M 164 ${z} C 170 130, 196 120, 196 108 C 196 98, 184 98, 184 106 C 184 112, 192 112, 190 106`} {...linia(hl.has("liscie"), R.zielenJasna, 3, k)} />
    </g>
  );
}

function Skrzyp({ hl, k }: RysProps) {
  const z = 166;
  const wezly = Array.from({ length: 7 }, (_, i) => z - 16 - i * 19);
  return (
    <g>
      <Ziemia y={z} k={k} />
      <path d={`M 40 ${z + 16} C 100 ${z + 12}, 180 ${z + 20}, 262 ${z + 14}`} {...linia(hl.has("podstawa"), R.drewno, 4, k)} />
      {[60, 110, 160, 220].map((x, i) => (
        <path key={i} d={`M ${x} ${z + 16} q ${-4 + i * 2} 10 ${-2 + i} 20`} {...linia(hl.has("podstawa"), R.chwytnik, 1.4, k)} />
      ))}
      <line x1={110} y1={z + 15} x2={110} y2={z} {...linia(hl.has("podstawa"), R.drewno, 3, k)} />
      <line x1={210} y1={z + 15} x2={210} y2={z} {...linia(hl.has("podstawa"), R.drewno, 3, k)} />
      {wezly.map((y, i) => {
        const L = 46 - i * 5;
        return (
          <g key={i}>
            {[-1, 1].flatMap((s) =>
              [0.55, 0.85].map((f, j) => <line key={`${s}${j}`} x1={110} y1={y} x2={110 + s * L * f} y2={y - L * 0.55 * f - 4} {...linia(hl.has("lodyga"), R.zielen, 1.8, k)} />),
            )}
          </g>
        );
      })}
      <line x1={110} y1={z} x2={110} y2={z - 150} {...linia(hl.has("lodyga"), R.zielenCiemna, 4, k)} />
      {wezly.map((y, i) => (
        <rect key={i} x={105} y={y - 2} width={10} height={6} rx={1.5} {...obrys(hl.has("liscie"), "#2f4a2c", k, 0.95)} />
      ))}
      <line x1={210} y1={z} x2={210} y2={z - 92} {...linia(hl.has("lodyga"), "#c9a77e", 4, k)} />
      {[z - 26, z - 54, z - 80].map((y, i) => (
        <path key={i} d={`M 203 ${y} l 7 -8 l 7 8 Z`} {...obrys(hl.has("liscie"), "#8a6a45", k, 0.9)} />
      ))}
      <ellipse cx={210} cy={z - 112} rx={9} ry={22} {...obrys(hl.has("rozmnazanie"), "#b8925e", k, 0.95)} />
      {[-12, -2, 8].map((dy, i) => (
        <line key={i} x1={202} y1={z - 112 + dy} x2={218} y2={z - 112 + dy} stroke="#6f5334" strokeWidth={1.2 * k} />
      ))}
    </g>
  );
}

/** Łodyga gęsto okryta drobnymi listkami: gruba kreska i krótkie „ząbki” po obu stronach. */
function Owlosiona({ d, pts, hl, k }: { d: string; pts: Pt[]; hl: ReadonlySet<string>; k: number }) {
  return (
    <g>
      <path d={d} {...linia(hl.has("lodyga"), R.zielenCiemna, 6, k)} />
      {pts.map(([x, y], i) => (
        <g key={i}>
          <line x1={x - 4} y1={y - 3} x2={x - 8} y2={y - 8} {...linia(hl.has("liscie"), R.zielen, 1.8, k)} />
          <line x1={x + 4} y1={y - 3} x2={x + 8} y2={y - 8} {...linia(hl.has("liscie"), R.zielen, 1.8, k)} />
        </g>
      ))}
    </g>
  );
}

function Widlak({ hl, k }: RysProps) {
  const z = 172;
  const pelzajaca: Pt[] = Array.from({ length: 26 }, (_, i) => [20 + i * 10, z - 8 - 4 * Math.sin(i * 0.6)]);
  const pion = (x: number, top: number): Pt[] => Array.from({ length: Math.floor((z - 10 - top) / 7) }, (_, i) => [x, z - 12 - i * 7]);
  return (
    <g>
      <Ziemia y={z} k={k} />
      {[40, 100, 160, 230].map((x, i) => (
        <path key={i} d={`M ${x} ${z - 6} q ${3 - i * 2} 10 ${-2 + i} 20`} {...linia(hl.has("podstawa"), R.chwytnik, 1.6, k)} />
      ))}
      <Owlosiona d={`M ${pelzajaca.map((p) => p.join(" ")).join(" L ")}`} pts={pelzajaca} hl={hl} k={k} />
      <Owlosiona d={`M 90 ${z - 10} L 90 104`} pts={pion(90, 104)} hl={hl} k={k} />
      <Owlosiona d={`M 90 112 Q 90 96 74 84`} pts={[[86, 102], [80, 92], [75, 86]]} hl={hl} k={k} />
      <Owlosiona d={`M 90 112 Q 90 96 106 84`} pts={[[94, 102], [100, 92], [105, 86]]} hl={hl} k={k} />
      <Owlosiona d={`M 196 ${z - 10} L 196 120`} pts={pion(196, 120)} hl={hl} k={k} />
      <line x1={196} y1={122} x2={196} y2={64} {...linia(hl.has("lodyga"), "#b9c98e", 2, k)} />
      <path d="M 196 66 q 0 -10 -9 -16" {...linia(hl.has("lodyga"), "#b9c98e", 2, k)} />
      <path d="M 196 66 q 0 -10 9 -16" {...linia(hl.has("lodyga"), "#b9c98e", 2, k)} />
      <ellipse cx={185} cy={34} rx={6} ry={17} transform="rotate(-10 185 34)" {...obrys(hl.has("rozmnazanie"), "#d9c27a", k, 0.95)} />
      <ellipse cx={207} cy={34} rx={6} ry={17} transform="rotate(10 207 34)" {...obrys(hl.has("rozmnazanie"), "#d9c27a", k, 0.95)} />
    </g>
  );
}

function Konwalia({ hl, k }: RysProps) {
  const z = 170;
  const dzwonki: Pt[] = [
    [160, 58],
    [172, 72],
    [182, 88],
    [190, 104],
    [196, 120],
  ];
  return (
    <g>
      <Ziemia y={z} k={k} />
      <path d={`M 70 ${z + 10} C 110 ${z + 6}, 170 ${z + 14}, 230 ${z + 8}`} {...linia(hl.has("podstawa"), R.drewno, 4, k)} />
      <path d={`M 122 ${z} C 70 120, 70 60, 98 30 C 116 70, 124 120, 126 ${z} Z`} {...obrys(hl.has("liscie"), R.zielen, k, 0.75)} />
      <path d={`M 130 ${z} C 176 130, 214 90, 236 70 C 214 110, 160 150, 136 ${z} Z`} {...obrys(hl.has("liscie"), R.zielen, k, 0.7)} />
      <path d={`M 130 ${z} C 132 110, 140 60, 160 46`} {...linia(hl.has("lodyga"), R.zielenCiemna, 2.4, k)} />
      {dzwonki.map(([x, y], i) => (
        <g key={i}>
          <line x1={x - 10} y1={y - 8} x2={x} y2={y} stroke={R.zielenCiemna} strokeWidth={1.4 * k} />
          <path d={`M ${x - 7} ${y} C ${x - 7} ${y + 12}, ${x + 7} ${y + 12}, ${x + 7} ${y} Z`} {...obrys(hl.has("rozmnazanie"), "#f2efe6", k, 0.95)} />
        </g>
      ))}
    </g>
  );
}

const DANE: KluczDane = {
  start: "rozmnazanie",
  pytania: {
    rozmnazanie: {
      tekst: ["Czy roślina ma kwiaty,", "szyszki albo nasiona?"],
      cechy: ["rozmnazanie"],
      odp: [
        { id: "nasiona", label: "tak – ma kwiaty, szyszki lub nasiona", etap: "nasienna", dalej: "=nasienne" },
        { id: "zarodnie", label: "nie – ma tylko zarodnie", etap: "zarodnikowa", dalej: "podstawa" },
      ],
    },
    podstawa: {
      tekst: ["Co ma roślina u podstawy?"],
      cechy: ["podstawa"],
      odp: [
        { id: "bez-korzeni", label: "nie ma korzeni – najwyżej chwytniki", etap: "bez korzeni", dalej: "=mchy" },
        { id: "korzenie", label: "korzenie i podziemne kłącze", etap: "korzenie", dalej: "liscie" },
      ],
    },
    liscie: {
      tekst: ["Jakie ma liście?"],
      cechy: ["liscie"],
      odp: [
        { id: "duze", label: "duże i pierzaste, od spodu zarodnie", etap: "duże liście", dalej: "=paprocie" },
        { id: "drobne", label: "drobne – łuseczki albo pochewki", etap: "drobne liście", dalej: "lodyga" },
      ],
    },
    lodyga: {
      tekst: ["Jak wygląda łodyga?"],
      cechy: ["lodyga"],
      odp: [
        { id: "czlony", label: "z kolankami i okółkami gałązek", etap: "kolanka", dalej: "=skrzypy" },
        { id: "ploza", label: "płoży się, gęsto okryta listkami", etap: "płożąca", dalej: "=widlaki" },
      ],
    },
  },
  wyniki: {
    mchy: {
      nazwa: "Mchy",
      podpis: "rośliny zarodnikowe bez korzeni",
      cechy: ["niskie, rosną gęstą darnią", "łodyżki z drobnymi listkami", "zarodnia na cienkim trzonku"],
      dopisek: "np. płonnik pospolity, torfowiec",
      hl: ["podstawa", "rozmnazanie"],
    },
    paprocie: {
      nazwa: "Paprocie",
      podpis: "paprociowe",
      cechy: ["duże, zwykle pierzaste liście", "młode liście zwinięte jak pastorał", "zarodnie w kupkach na spodzie liści"],
      dopisek: "np. narecznica samcza, orlica pospolita",
      hl: ["liscie", "rozmnazanie"],
    },
    skrzypy: {
      nazwa: "Skrzypy",
      podpis: "paprociowe",
      cechy: ["łodyga z kolankami, szorstka, pusta w środku", "okółki cienkich zielonych gałązek", "zarodnie w kłosie na szczycie pędu"],
      dopisek: "np. skrzyp polny, skrzyp leśny",
      hl: ["lodyga", "rozmnazanie"],
    },
    widlaki: {
      nazwa: "Widłaki",
      podpis: "paprociowe – w Polsce pod ochroną",
      cechy: ["łodyga płoży się i rozwidla", "gęsto okryta drobnymi listkami", "zarodnie w kłosach na szczytach pędów"],
      dopisek: "np. widłak goździsty, widłak jałowcowaty",
      hl: ["lodyga", "liscie", "rozmnazanie"],
    },
    nasienne: {
      nazwa: "Roślina nasienna",
      podpis: "to nie mech ani roślina paprociowa",
      cechy: ["ma kwiaty albo szyszki", "rozmnaża się przez nasiona", "wkrótce poznasz ją dokładniej"],
      dopisek: "np. konwalia majowa, sosna, mniszek",
      hl: ["rozmnazanie"],
    },
  },
  okazy: [
    { id: "plonnik", nazwa: "płonnik", pelna: "płonnik pospolity", wynik: "mchy", Rys: Plonnik },
    { id: "torfowiec", nazwa: "torfowiec", pelna: "torfowiec", wynik: "mchy", Rys: Torfowiec },
    { id: "narecznica", nazwa: "narecznica", pelna: "narecznica samcza", wynik: "paprocie", Rys: Narecznica },
    { id: "skrzyp", nazwa: "skrzyp", pelna: "skrzyp polny", wynik: "skrzypy", Rys: Skrzyp },
    { id: "widlak", nazwa: "widłak", pelna: "widłak goździsty", wynik: "widlaki", Rys: Widlak },
    { id: "konwalia", nazwa: "konwalia", pelna: "konwalia majowa", wynik: "nasienne", Rys: Konwalia },
  ],
};

export default function KluczRoslinZarodnikowych() {
  return <Klucz dane={DANE} />;
}
