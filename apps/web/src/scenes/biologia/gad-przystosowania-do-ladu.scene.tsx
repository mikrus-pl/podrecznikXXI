/**
 * Gad – cztery przystosowania do życia na suchym lądzie (2D, SVG), lekcja `gady-podboj-ladu`.
 *
 * U góry jaszczurka zwinka w widoku z boku (sylwetka z łuskami, płuca „jak na prześwietleniu”, kończyny
 * z pazurami) i jaja zagrzebane w piasku. Pod spodem pytanie – problem, który stawia ląd – i dwie karty:
 * po lewej rozwiązanie płaza (żaba), po prawej rozwiązanie gada. Przystosowanie wybiera się przyciskami
 * (`pokaz`) albo kliknięciem elementu jaszczurki:
 *   „skora”    – przekrój skóry: cienka, wilgotna skóra płaza (woda paruje) i rogowe łuski gada (woda zostaje),
 *   „pluca”    – płuco płaza (prosty worek) i płuco gada (przegrody); pasek = długość ściany płuca na rysunku,
 *   „konczyny” – stopa żaby (palce bez pazurów, błona pławna) i stopa jaszczurki (palce z pazurami),
 *   „jajo”     – skrzek w wodzie i przekrój jaja gada: skorupka, owodnia z płynem, żółtko, zarodek.
 * Rysunki są schematyczne (kolory i skala umowne). Scena nie ma animacji.
 *
 * Elementy (id → YAML `parts`): "skora", "pluca", "konczyny", "jajo", "plaz", "skorupka", "owodnia", "zoltko", "zarodek".
 * Stan (`controls` / `state` / `params`):
 *   pokaz ("skora") – "skora" | "pluca" | "konczyny" | "jajo".
 * zespół: B6d
 */
import { useEffect, useRef } from "react";
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { B } from "./svg-wspolne";
import { FS, Karta, Kropla, Napis, Strzalka, VB, Z, gladka, type Pt } from "./gad-przystosowania-do-ladu-wspolne";

type Pokaz = "skora" | "pluca" | "konczyny" | "jajo";
const POKAZ: readonly Pokaz[] = ["skora", "pluca", "konczyny", "jajo"];
/** element wybrany na liście albo na rysunku → przystosowanie, które pokazują karty */
const Z_ELEMENTU: Record<string, Pokaz> = {
  skora: "skora",
  pluca: "pluca",
  konczyny: "konczyny",
  jajo: "jajo",
  skorupka: "jajo",
  owodnia: "jajo",
  zoltko: "jajo",
  zarodek: "jajo",
};
const PYTANIE: Record<Pokaz, string> = {
  skora: "Jak nie stracić wody przez skórę?",
  pluca: "Jak oddychać bez pomocy skóry?",
  konczyny: "Jak chodzić po twardym podłożu?",
  jajo: "Jak rozmnażać się z dala od wody?",
};
const PODPIS: Record<Pokaz, [[string, string], [string, string]]> = {
  skora: [
    ["woda paruje", "przez skórę"],
    ["łuski", "zatrzymują wodę"],
  ],
  pluca: [
    ["mała powierzchnia", "ściany płuca"],
    ["duża powierzchnia", "ściany płuca"],
  ],
  konczyny: [
    ["palce bez pazurów,", "z błoną pławną"],
    ["palce", "z pazurami"],
  ],
  jajo: [
    ["skrzek – rozwija się", "tylko w wodzie"],
    ["jajo – rozwija się", "na lądzie"],
  ],
};

/* ───────────────────────── jaszczurka zwinka ───────────────────────── */

const GRZBIET: Pt[] = [
  [31, 97],
  [36, 87],
  [50, 79],
  [72, 74],
  [96, 75],
  [116, 81],
  [140, 74],
  [180, 68],
  [225, 68],
  [258, 72],
  [285, 80],
  [330, 89],
  [380, 98],
  [430, 108],
  [480, 118],
  [530, 129],
  [578, 141, 1],
];
const BRZUCH: Pt[] = [
  [530, 136],
  [480, 128],
  [430, 121],
  [380, 115],
  [330, 112],
  [285, 113],
  [258, 119],
  [225, 123],
  [180, 123],
  [145, 118],
  [118, 112],
  [96, 111],
  [72, 110],
  [48, 107],
  [36, 104],
];
const CIALO = gladka([...GRZBIET, ...BRZUCH], true);
const LINIA_GRZBIETU = gladka(GRZBIET.slice(4));

/** wysokość linii grzbietu nad punktem x (do plam na grzbiecie) */
function grzbietY(x: number) {
  for (let i = 0; i < GRZBIET.length - 1; i++) {
    const a = GRZBIET[i]!;
    const b = GRZBIET[i + 1]!;
    if (x >= a[0] && x <= b[0]) return a[1] + ((b[1] - a[1]) * (x - a[0])) / (b[0] - a[0]);
  }
  return 100;
}

/** drobne, zachodzące na siebie łuski – jedna ścieżka przycięta do ciała */
const LUSKI = (() => {
  let d = "";
  for (let r = 0; r < 12; r++) {
    for (let c = 0; c < 62; c++) {
      const x = 30 + c * 9 + (r % 2) * 4.5;
      const y = 66 + r * 7;
      d += `M${x - 4.5},${y} q4.5,6 9,0 `;
    }
  }
  return d;
})();

interface Noga {
  /** nasada → staw (łokieć, kolano) → nadgarstek albo staw skokowy */
  staw: [Pt, Pt, Pt];
  /** końce palców */
  palce: Pt[];
}

function Konczyna({ staw, palce, dalsza, akcent }: Noga & { dalsza?: boolean; akcent: boolean }) {
  const [a, b, c] = staw;
  const kolor = dalsza ? Z.gadCien : Z.gad;
  const kontur = akcent ? Z.akcent : dalsza ? "#8d8a9c" : Z.linia;
  return (
    <g>
      {palce.map((p, i) => {
        const dx = p[0] - c[0];
        const dy = p[1] - c[1];
        const l = Math.hypot(dx, dy) || 1;
        const ux = dx / l;
        const uy = dy / l;
        return (
          <g key={i}>
            <line x1={c[0]} y1={c[1]} x2={p[0]} y2={p[1]} stroke={kontur} strokeWidth={5.2} strokeLinecap="round" />
            <line x1={c[0]} y1={c[1]} x2={p[0]} y2={p[1]} stroke={kolor} strokeWidth={3.2} strokeLinecap="round" />
            {/* pazur */}
            <path d={`M${p[0]},${p[1]} q${ux * 4},${uy * 4} ${ux * 5.5},${uy * 5.5 + 3.2}`} fill="none" stroke={akcent ? Z.akcent : Z.rog} strokeWidth={akcent ? 2.6 : 2} strokeLinecap="round" />
          </g>
        );
      })}
      {/* ramię (udo) grubsze, przedramię (podudzie) cieńsze */}
      <path d={`M${a[0]},${a[1]} L${b[0]},${b[1]} L${c[0]},${c[1]}`} fill="none" stroke={kontur} strokeWidth={13} strokeLinecap="round" strokeLinejoin="round" />
      <path d={`M${a[0]},${a[1]} L${b[0]},${b[1]}`} fill="none" stroke={kontur} strokeWidth={17} strokeLinecap="round" />
      <path d={`M${a[0]},${a[1]} L${b[0]},${b[1]} L${c[0]},${c[1]}`} fill="none" stroke={kolor} strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" />
      <path d={`M${a[0]},${a[1]} L${b[0]},${b[1]}`} fill="none" stroke={kolor} strokeWidth={14} strokeLinecap="round" />
    </g>
  );
}

/* jaszczurka w marszu: bliższa przednia noga wysunięta, bliższa tylna odepchnięta; dalsze – odwrotnie */
const PRZEDNIA: Noga = {
  staw: [
    [140, 108],
    [124, 128],
    [112, 144],
  ],
  palce: [
    [92, 138],
    [88, 144],
    [89, 150],
    [96, 155],
    [108, 157],
  ],
};
const PRZEDNIA_DALSZA: Noga = {
  staw: [
    [152, 108],
    [170, 126],
    [164, 144],
  ],
  palce: [
    [146, 141],
    [143, 147],
    [146, 153],
    [154, 156],
  ],
};
const TYLNA: Noga = {
  staw: [
    [264, 108],
    [246, 131],
    [278, 144],
  ],
  palce: [
    [256, 146],
    [254, 152],
    [259, 157],
    [270, 159],
    [293, 153],
  ],
};
const TYLNA_DALSZA: Noga = {
  staw: [
    [250, 106],
    [222, 122],
    [228, 143],
  ],
  palce: [
    [208, 140],
    [204, 146],
    [207, 152],
    [216, 156],
  ],
};

const PLUCO = gladka(
  [
    [152, 93],
    [162, 81],
    [182, 78],
    [204, 80],
    [216, 90],
    [210, 102],
    [188, 106],
    [166, 104],
  ],
  true,
);

function Jaszczurka({ sel }: { sel: Pokaz }) {
  const plamy = Array.from({ length: 9 }, (_, i) => 126 + i * 21);
  const prazki = Array.from({ length: 10 }, (_, i) => 316 + i * 23);
  return (
    <g>
      <defs>
        <clipPath id="gad-cialo">
          <path d={CIALO} />
        </clipPath>
      </defs>
      {/* piasek i dołek z jajami */}
      <path d="M0,153 Q150,147 300,151 Q400,153 428,157 Q470,197 520,159 Q560,151 600,153 L600,196 L0,196 Z" fill={Z.ziemia} opacity={0.34} pointerEvents="none" />
      <SvgPart id="jajo" anchor={[540, 178]}>
        {[
          [452, 169, -18],
          [488, 173, 8],
          [470, 161, 24],
        ].map(([x, y, a], i) => (
          <ellipse key={i} cx={x} cy={y} rx={17} ry={11} transform={`rotate(${a} ${x} ${y})`} fill="#e6dcc0" fillOpacity={0.92} stroke={sel === "jajo" ? Z.akcent : Z.koscCien} strokeWidth={sel === "jajo" ? 3.2 : 1.6} />
        ))}
      </SvgPart>

      <SvgPart id="konczyny">
        <Konczyna {...PRZEDNIA_DALSZA} dalsza akcent={sel === "konczyny"} />
        <Konczyna {...TYLNA_DALSZA} dalsza akcent={sel === "konczyny"} />
      </SvgPart>

      <SvgPart id="skora" anchor={[330, 60]}>
        <path d={CIALO} fill={Z.gad} stroke={sel === "skora" ? Z.akcent : Z.linia} strokeWidth={sel === "skora" ? 3.6 : 2} strokeLinejoin="round" />
        <g clipPath="url(#gad-cialo)" pointerEvents="none">
          {/* brązowy grzbiet i jaśniejszy brzuch zwinki */}
          <path d={LINIA_GRZBIETU} fill="none" stroke="#7a6243" strokeWidth={26} opacity={0.6} />
          <path d={`${gladka(BRZUCH)} L31,97 L31,170 L590,170 Z`} fill="#dfe0aa" opacity={0.3} transform="translate(0,-10)" />
          <path d={LUSKI} fill="none" stroke={sel === "skora" ? Z.akcent : "#2c331c"} strokeOpacity={sel === "skora" ? 0.75 : 0.5} strokeWidth={1} />
          {/* ciemne plamy z jasnym środkiem */}
          {plamy.map((x) => (
            <g key={x}>
              <ellipse cx={x} cy={grzbietY(x) + 14} rx={7.5} ry={5} fill="#34301f" opacity={0.8} />
              <circle cx={x} cy={grzbietY(x) + 14} r={1.9} fill="#ece6cf" />
            </g>
          ))}
          {prazki.map((x) => (
            <ellipse key={x} cx={x} cy={grzbietY(x) + 7} rx={5} ry={2.6} fill="#34301f" opacity={0.65} />
          ))}
        </g>
        {/* głowa: oko z powieką, pysk, nozdrze, otwór uszny */}
        <g pointerEvents="none">
          <path d="M32,99 Q58,105 90,100" fill="none" stroke="#2c331c" strokeWidth={1.8} strokeLinecap="round" />
          <circle cx={68} cy={87} r={5.4} fill={Z.ciemny} stroke="#d9cfae" strokeWidth={1.5} />
          <circle cx={66.5} cy={85.5} r={1.4} fill="#f2f1f8" />
          <circle cx={39} cy={92} r={1.3} fill={Z.ciemny} />
          <ellipse cx={99} cy={92} rx={3} ry={4.8} fill={Z.ciemny} opacity={0.65} />
        </g>
      </SvgPart>

      {/* płuca – widoczne „na prześwietleniu” */}
      <SvgPart id="pluca" anchor={[184, 44]}>
        <path d="M94,102 Q124,101 154,93" fill="none" stroke={sel === "pluca" ? Z.akcent : "#f2f1f8"} strokeOpacity={0.75} strokeWidth={2} strokeDasharray="4 3" />
        <path d={PLUCO} fill={Z.krew} fillOpacity={0.55} stroke={sel === "pluca" ? Z.akcent : "#f2f1f8"} strokeWidth={sel === "pluca" ? 3 : 1.8} strokeDasharray={sel === "pluca" ? undefined : "4 3"} />
        <path d="M166,83 l2,18 M178,80 l1,23 M190,80 l-1,24 M202,82 l-3,20" fill="none" stroke={sel === "pluca" ? Z.akcent : "#f2f1f8"} strokeOpacity={0.8} strokeWidth={1.4} />
      </SvgPart>

      <SvgPart id="konczyny" anchor={[190, 170]}>
        <Konczyna {...PRZEDNIA} akcent={sel === "konczyny"} />
        <Konczyna {...TYLNA} akcent={sel === "konczyny"} />
      </SvgPart>
      <Napis x={14} y={36} color={B.muted} size={FS.txt}>
        jaszczurka zwinka
      </Napis>
    </g>
  );
}

/* ───────────────────────── karty porównania (pole 264 × 216) ───────────────────────── */

const PW = 264;
const PH = 216;

function Tkanka({ gora }: { gora: number }) {
  return (
    <g pointerEvents="none">
      <rect x={0} y={gora} width={PW} height={PH - gora} fill={Z.skora} opacity={0.42} />
      <path d={`M0,${gora + 52} q22,-10 44,0 t44,0 t44,0 t44,0 t44,0 t44,0`} fill="none" stroke={Z.krew} strokeWidth={5} opacity={0.8} />
    </g>
  );
}

function SkoraPlaza() {
  return (
    <g clipPath="url(#gad-pole)">
      <Tkanka gora={112} />
      {/* cienki naskórek i warstwa śluzu */}
      <rect x={0} y={96} width={PW} height={16} fill={Z.plaz} />
      <path d={`M0,96 q16,-7 33,0 t33,0 t33,0 t33,0 t33,0 t33,0 t33,0 t33,0 L${PW},88 L0,88 Z`} fill={Z.woda} opacity={0.5} />
      {/* gruczoły śluzowe */}
      {[62, 196].map((x) => (
        <path key={x} d={`M${x - 3},96 L${x - 3},118 Q${x - 16},124 ${x - 14},138 Q${x},152 ${x + 14},138 Q${x + 16},124 ${x + 3},118 L${x + 3},96 Z`} fill={Z.woda} fillOpacity={0.4} stroke={Z.woda} strokeWidth={1.6} />
      ))}
      {/* woda z ciała paruje */}
      {[30, 128, 232].map((x, i) => (
        <g key={x}>
          <Kropla x={x} y={190 - (i % 2) * 8} r={6} />
          <Strzalka x1={x} y1={176 - (i % 2) * 8} x2={x} y2={40} color={Z.woda} />
          <Kropla x={x + 14} y={30 + i * 6} r={4.5} opacity={0.75} />
          <Kropla x={x - 12} y={56 - i * 5} r={3.5} opacity={0.5} />
        </g>
      ))}
    </g>
  );
}

function SkoraGada({ akcent }: { akcent: boolean }) {
  return (
    <g clipPath="url(#gad-pole)">
      <Tkanka gora={112} />
      <rect x={0} y={98} width={PW} height={14} fill={Z.gad} />
      {/* rogowe łuski zachodzą na siebie jak dachówki */}
      {[4, 3, 2, 1, 0].map((i) => {
        const x = -34 + i * 62;
        return (
          <path
            key={i}
            d={`M${x},100 L${x + 26},74 Q${x + 60},62 ${x + 96},80 L${x + 86},94 Q${x + 58},84 ${x + 36},100 Z`}
            fill={Z.rog}
            stroke={akcent ? Z.akcent : "#5d5132"}
            strokeWidth={akcent ? 3 : 2}
            strokeLinejoin="round"
          />
        );
      })}
      {/* woda zostaje pod łuskami */}
      {[42, 132, 222].map((x, i) => (
        <g key={x}>
          <Kropla x={x} y={194 - (i % 2) * 8} r={6} />
          <Strzalka x1={x} y1={180 - (i % 2) * 8} x2={x} y2={122} color={Z.woda} stop />
        </g>
      ))}
    </g>
  );
}

/**
 * Płuco: worek z rurką. `n` przegród rośnie od ściany do środka (`glebokosc`), każda może mieć boczne odgałęzienia.
 * Zwraca też długość ściany na rysunku – z niej liczony jest pasek pod płucem.
 */
function pluco(n: number, glebokosc: (i: number) => number, galazka = 0) {
  const cx = PW / 2;
  const cy = 106;
  const rx = 100;
  const ry = 72;
  let d = "";
  let dlugosc = Math.PI * (3 * (rx + ry) - Math.sqrt((3 * rx + ry) * (rx + 3 * ry))); // obwód elipsy (Ramanujan)
  for (let i = 0; i < n; i++) {
    const a = -Math.PI / 2 + ((i + 0.5) / n) * 2 * Math.PI;
    const wx = cx + rx * Math.cos(a);
    const wy = cy + ry * Math.sin(a);
    const l = glebokosc(i);
    // przegroda rośnie prostopadle do ściany, w stronę środka
    let nx = -Math.cos(a) / rx;
    let ny = -Math.sin(a) / ry;
    const nl = Math.hypot(nx, ny);
    nx /= nl;
    ny /= nl;
    d += `M${wx.toFixed(1)},${wy.toFixed(1)} l${(nx * l).toFixed(1)},${(ny * l).toFixed(1)} `;
    dlugosc += 2 * l;
    if (galazka > 0) {
      const mx = wx + nx * l * 0.55;
      const my = wy + ny * l * 0.55;
      const s = i % 2 ? 1 : -1;
      d += `M${mx.toFixed(1)},${my.toFixed(1)} l${((nx * 0.5 - ny * s) * galazka).toFixed(1)},${((ny * 0.5 + nx * s) * galazka).toFixed(1)} `;
      dlugosc += 2 * galazka * Math.hypot(0.5, 1);
    }
  }
  return { cx, cy, rx, ry, przegrody: d, dlugosc };
}
const PLUCO_PLAZA = pluco(9, () => 8);
const PLUCO_GADA = pluco(20, (i) => 24 + (i % 3) * 7, 10);

function Pluco({ model, akcent }: { model: ReturnType<typeof pluco>; akcent: boolean }) {
  const { cx, cy, rx, ry } = model;
  const sciana = akcent ? Z.akcent : "#f2f1f8";
  return (
    <g>
      {/* tchawica i worek płucny */}
      <path d={`M${cx - 10},4 L${cx - 10},${cy - ry + 6} M${cx + 10},4 L${cx + 10},${cy - ry + 6}`} fill="none" stroke={sciana} strokeWidth={3} strokeLinecap="round" />
      <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill={Z.krew} fillOpacity={0.3} stroke={sciana} strokeWidth={3} />
      <rect x={cx - 8.5} y={cy - ry - 4} width={17} height={10} fill="#3a2738" />
      <path d={model.przegrody} fill="none" stroke={sciana} strokeWidth={2.6} strokeLinecap="round" />
      {/* pasek: długość ściany płuca na rysunku */}
      <rect x={10} y={PH - 14} width={PW - 20} height={10} rx={5} fill="rgba(255,255,255,0.08)" />
      <rect x={10} y={PH - 14} width={((PW - 20) * model.dlugosc) / PLUCO_GADA.dlugosc} height={10} rx={5} fill={sciana} />
    </g>
  );
}

function StopaPlaza() {
  const piet: Pt = [132, 196];
  const palce: Pt[] = [
    [44, 118],
    [78, 60],
    [126, 26],
    [176, 48],
    [216, 104],
  ];
  // błona pławna: łuk między końcami sąsiednich palców, wklęsły w stronę pięty
  let blona = `M${palce[0]![0]},${palce[0]![1]}`;
  for (let i = 0; i < palce.length - 1; i++) {
    const a = palce[i]!;
    const b = palce[i + 1]!;
    const mx = (a[0] + b[0]) / 2;
    const my = (a[1] + b[1]) / 2;
    blona += ` Q${mx + (piet[0] - mx) * 0.3},${my + (piet[1] - my) * 0.3} ${b[0]},${b[1]}`;
  }
  blona += ` L${piet[0] + 16},${piet[1] - 20} L${piet[0] - 16},${piet[1] - 20} Z`;
  return (
    <g>
      <path d={blona} fill={Z.plaz} fillOpacity={0.4} stroke={Z.linia} strokeWidth={1.6} strokeLinejoin="round" />
      {palce.map((p, i) => (
        <g key={i}>
          <line x1={piet[0]} y1={piet[1] - 16} x2={p[0]} y2={p[1]} stroke={Z.plaz} strokeWidth={11} strokeLinecap="round" />
          <circle cx={p[0]} cy={p[1]} r={7.5} fill={Z.plaz} stroke={Z.linia} strokeWidth={1.4} />
        </g>
      ))}
      <path d={`M${piet[0] - 22},${PH} L${piet[0] - 18},${piet[1] - 22} Q${piet[0]},${piet[1] - 34} ${piet[0] + 18},${piet[1] - 22} L${piet[0] + 22},${PH} Z`} fill={Z.plaz} />
    </g>
  );
}

function StopaGada({ akcent }: { akcent: boolean }) {
  const piet: Pt = [128, 196];
  // palce: nasada → staw → koniec (czwarty najdłuższy, piąty odstaje w bok)
  const palce: [Pt, Pt, Pt][] = [
    [
      [112, 170],
      [80, 142],
      [50, 126],
    ],
    [
      [120, 164],
      [96, 104],
      [78, 62],
    ],
    [
      [130, 162],
      [128, 92],
      [120, 34],
    ],
    [
      [140, 164],
      [164, 96],
      [176, 24],
    ],
    [
      [148, 176],
      [190, 160],
      [228, 128],
    ],
  ];
  return (
    <g>
      {palce.map(([a, b, c], i) => {
        const dx = c[0] - b[0];
        const dy = c[1] - b[1];
        const l = Math.hypot(dx, dy) || 1;
        const ux = dx / l;
        const uy = dy / l;
        const d = gladka([a, b, c]);
        return (
          <g key={i}>
            <path d={d} fill="none" stroke={Z.linia} strokeWidth={11} strokeLinecap="round" />
            <path d={d} fill="none" stroke={Z.gad} strokeWidth={8.5} strokeLinecap="round" />
            {/* pazur: zakrzywiony, rogowy */}
            <path
              d={`M${c[0] - uy * 4},${c[1] + ux * 4} Q${c[0] + ux * 16 - uy * 2},${c[1] + uy * 16 + ux * 2} ${c[0] + ux * 20 + uy * 9},${c[1] + uy * 20 - ux * 9} Q${c[0] + ux * 9 + uy * 5},${c[1] + uy * 9 - ux * 5} ${c[0] + uy * 4},${c[1] - ux * 4} Z`}
              fill={akcent ? Z.akcent : Z.rog}
              stroke={akcent ? Z.akcent : "#5d5132"}
              strokeWidth={1.4}
              strokeLinejoin="round"
            />
          </g>
        );
      })}
      <path d={`M${piet[0] - 24},${PH} L${piet[0] - 22},${piet[1] - 24} Q${piet[0] + 2},${piet[1] - 46} ${piet[0] + 26},${piet[1] - 20} L${piet[0] + 24},${PH} Z`} fill={Z.gad} stroke={Z.linia} strokeWidth={1.6} />
    </g>
  );
}

function Skrzek() {
  const kule: [number, number][] = [
    [84, 96],
    [124, 84],
    [164, 98],
    [66, 134],
    [106, 126],
    [146, 132],
    [186, 136],
    [92, 166],
    [132, 170],
    [170, 172],
  ];
  return (
    <g clipPath="url(#gad-pole)">
      {/* woda stawu */}
      <rect x={0} y={44} width={PW} height={PH - 44} fill={Z.woda} opacity={0.14} />
      <path d={`M0,44 q16,-7 33,0 t33,0 t33,0 t33,0 t33,0 t33,0 t33,0 t33,0`} fill="none" stroke={Z.woda} strokeWidth={2.5} />
      {kule.map(([x, y], i) => (
        <g key={i}>
          <circle cx={x} cy={y} r={21} fill="#cfe4f2" fillOpacity={0.26} stroke="#cfe4f2" strokeOpacity={0.7} strokeWidth={1.5} />
          <circle cx={x + (i % 3) - 1} cy={y + (i % 2) * 2} r={7} fill="#14131c" stroke="#8d8a92" strokeWidth={1} />
        </g>
      ))}
    </g>
  );
}

function JajoGada() {
  const scene = useScene();
  const wyb = scene.active ?? scene.focus;
  const k = (id: string, zwykly: string) => (wyb === id ? Z.akcent : zwykly);
  return (
    <g>
      <SvgPart id="skorupka" anchor={[236, 30]}>
        <ellipse cx={132} cy={108} rx={124} ry={94} fill="#2a2733" fillOpacity={0.9} stroke={k("skorupka", "#e6dcc0")} strokeWidth={9} />
      </SvgPart>
      <SvgPart id="zoltko" anchor={[196, 150]}>
        <path d="M118,132 Q140,140 156,130" fill="none" stroke={Z.pokarm} strokeWidth={8} strokeLinecap="round" />
        <circle cx={186} cy={128} r={44} fill={Z.pokarm} fillOpacity={0.88} stroke={k("zoltko", "#8a6f2a")} strokeWidth={wyb === "zoltko" ? 3.5 : 2} />
        <path d="M150,126 q18,-14 30,2 q8,10 22,4 M168,128 q4,16 20,18" fill="none" stroke={Z.krew} strokeWidth={1.8} opacity={0.8} />
      </SvgPart>
      <SvgPart id="owodnia" anchor={[52, 46]}>
        <path
          d={gladka(
            [
              [34, 104],
              [48, 62],
              [88, 44],
              [128, 56],
              [146, 96],
              [138, 140],
              [102, 166],
              [58, 154],
            ],
            true,
          )}
          fill={Z.woda}
          fillOpacity={0.3}
          stroke={k("owodnia", Z.woda)}
          strokeWidth={wyb === "owodnia" ? 4 : 2.6}
        />
      </SvgPart>
      <SvgPart id="zarodek" anchor={[92, 110]}>
        {/* zwinięty zarodek: duża głowa z okiem, tułów, cienki ogon, zawiązki kończyn */}
        <path d="M112,104 l13,-6 M106,134 l13,7" fill="none" stroke={Z.gad} strokeWidth={6} strokeLinecap="round" />
        <path d="M86,90 C120,86 132,124 106,142 C88,152 68,144 66,126" fill="none" stroke={k("zarodek", Z.linia)} strokeWidth={18} strokeLinecap="round" />
        <path d="M66,126 C64,112 78,106 88,114 C94,120 90,128 84,128" fill="none" stroke={k("zarodek", Z.linia)} strokeWidth={8.5} strokeLinecap="round" />
        <path d="M86,90 C120,86 132,124 106,142 C88,152 68,144 66,126" fill="none" stroke={Z.gad} strokeWidth={14.5} strokeLinecap="round" />
        <path d="M66,126 C64,112 78,106 88,114 C94,120 90,128 84,128" fill="none" stroke={Z.gad} strokeWidth={5.5} strokeLinecap="round" />
        <path d="M50,84 Q54,62 78,64 Q98,68 96,88 Q92,102 72,100 Q56,100 50,84 Z" fill={Z.gad} stroke={k("zarodek", Z.linia)} strokeWidth={1.8} />
        <circle cx={66} cy={80} r={6} fill={Z.ciemny} />
        <circle cx={64.5} cy={78.5} r={1.5} fill="#f2f1f8" />
      </SvgPart>
    </g>
  );
}

export default function GadPrzystosowaniaDoLadu() {
  const scene = useScene();
  const pokazIn = useSceneValue<string>("pokaz", "skora");
  const pokaz: Pokaz = (POKAZ as readonly string[]).includes(pokazIn) ? (pokazIn as Pokaz) : "skora";

  // wybór elementu z listy albo z rysunku przełącza karty (przyciski pod sceną idą za nim)
  const pokazRef = useRef(pokaz);
  pokazRef.current = pokaz;
  const setValue = useRef(scene.setValue);
  setValue.current = scene.setValue;
  useEffect(() => {
    const cel = scene.active ? Z_ELEMENTU[scene.active] : undefined;
    if (cel && cel !== pokazRef.current) setValue.current("pokaz", cel);
  }, [scene.active]);

  const kx = [12, 306] as const;
  const ky = 232;
  const kw = 282;
  const kh = 320;
  const [lewy, prawy] = PODPIS[pokaz];
  return (
    <SvgStage viewBox={`0 0 ${VB.W} ${VB.H}`} role="img" aria-label={`Jaszczurka zwinka i porównanie z płazem. ${PYTANIE[pokaz]} Płaz: ${lewy.join(" ")}. Gad: ${prawy.join(" ")}.`}>
      <defs>
        <clipPath id="gad-pole">
          <rect x={0} y={0} width={PW} height={PH} rx={10} />
        </clipPath>
      </defs>
      <Jaszczurka sel={pokaz} />

      <Napis x={VB.W / 2} y={221} anchor="middle" weight={700} size={28}>
        {PYTANIE[pokaz]}
      </Napis>

      <SvgPart id="plaz" anchor={[kx[0] + kw - 26, ky + 22]}>
        <Karta x={kx[0]} y={ky} w={kw} h={kh} tytul="płaz – żaba" />
        <g transform={`translate(${kx[0] + 9} ${ky + 44})`}>
          {pokaz === "skora" && <SkoraPlaza />}
          {pokaz === "pluca" && <Pluco model={PLUCO_PLAZA} akcent={false} />}
          {pokaz === "konczyny" && <StopaPlaza />}
          {pokaz === "jajo" && <Skrzek />}
        </g>
        {lewy.map((t, i) => (
          <Napis key={i} x={kx[0] + kw / 2} y={ky + kh - 37 + i * 26} anchor="middle" size={24} color={B.muted}>
            {t}
          </Napis>
        ))}
      </SvgPart>

      <Karta x={kx[1]} y={ky} w={kw} h={kh} tytul="gad – jaszczurka" mocna />
      <g transform={`translate(${kx[1] + 9} ${ky + 44})`}>
        {pokaz === "skora" && (
          <SvgPart id="skora">
            <SkoraGada akcent />
          </SvgPart>
        )}
        {pokaz === "pluca" && (
          <SvgPart id="pluca">
            <Pluco model={PLUCO_GADA} akcent />
          </SvgPart>
        )}
        {pokaz === "konczyny" && (
          <SvgPart id="konczyny">
            <StopaGada akcent />
          </SvgPart>
        )}
        {pokaz === "jajo" && <JajoGada />}
      </g>
      {prawy.map((t, i) => (
        <Napis key={i} x={kx[1] + kw / 2} y={ky + kh - 37 + i * 26} anchor="middle" size={24}>
          {t}
        </Napis>
      ))}
    </SvgStage>
  );
}
