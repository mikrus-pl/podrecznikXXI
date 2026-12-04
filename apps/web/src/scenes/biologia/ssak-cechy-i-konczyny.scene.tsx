/**
 * Ssak – ten sam plan budowy kończyny w czterech kształtach oraz przekrój skóry (2D, SVG), lekcja `ssaki-lozyskowe`.
 *
 * Dwa widoki (`widok`):
 *   „konczyny” – u góry wybrany ssak z lekcji (`zwierze`: wilk – bieg, kret – kopanie, nietoperz – lot, delfin –
 *                pływanie) z kośćmi kończyny przedniej „na prześwietleniu”; u dołu cztery kończyny obok siebie,
 *                ustawione tak samo (bark u góry). Te same kości mają wszędzie ten sam kolor: ramię (jedna kość),
 *                przedramię (dwie kości), dłoń (nadgarstek i palce). Kliknięcie kończyny u dołu wybiera zwierzę.
 *   „skora”    – schematyczny przekrój skóry: włosy z warstwą powietrza między nimi, gruczoł łojowy przy włosie,
 *                gruczoł potowy, zapachowy i mlekowy (z brodawką), pod spodem warstwa tłuszczu. `pokaz` wybiera
 *                element: świeci akcentem, a rysunek pokazuje, co wytwarza (pot paruje, łój pokrywa włos, mleko).
 * Rysunki są schematyczne: sylwetki nie są w jednej skali, kości uproszczone (liczba kości palców umowna),
 * gruczoł mlekowy jest w rzeczywistości dużo większy niż pozostałe. Scena nie ma animacji.
 *
 * Elementy (id → YAML `parts`):
 *   konczyny: "ramie", "przedramie", "dlon", "sylwetka",
 *   skora:    "wlos", "gruczol-lojowy", "gruczol-potowy", "gruczol-zapachowy", "gruczol-mlekowy", "tluszcz".
 * Stan (`controls` / `state` / `params`):
 *   widok   ("konczyny") – "konczyny" | "skora",
 *   zwierze ("wilk")     – "wilk" | "kret" | "nietoperz" | "delfin" (widok konczyny),
 *   pokaz   ("wlos")     – id elementu skóry (widok skora): "wlos" | "gruczol-lojowy" | "gruczol-potowy" |
 *                          "gruczol-zapachowy" | "gruczol-mlekowy" | "tluszcz".
 * zespół: B6d
 */
import { useEffect, useRef, type ReactNode } from "react";
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { B } from "./svg-wspolne";
import { Kropla, Napis, Strzalka, VB, Z, gladka, type Pt } from "./gad-przystosowania-do-ladu-wspolne";

type Zwierze = "wilk" | "kret" | "nietoperz" | "delfin";
const ZWIERZETA: readonly Zwierze[] = ["wilk", "kret", "nietoperz", "delfin"];
const OPIS: Record<Zwierze, { nazwa: string; ruch: string }> = {
  wilk: { nazwa: "wilk", ruch: "bieg" },
  kret: { nazwa: "kret", ruch: "kopanie" },
  nietoperz: { nazwa: "nietoperz", ruch: "lot" },
  delfin: { nazwa: "delfin", ruch: "pływanie" },
};

/** Kolory kości – te same we wszystkich czterech kończynach. */
const K = {
  ramie: B.sun,
  przedramie: B.cyan,
  dlon: B.violet,
  inne: "#cfc6ad", // kości poza kończyną przednią (łopatka)
  cien: "#2a2733",
} as const;

const fx = (v: number) => Math.round(v * 10) / 10;

/** Kość: trzon z nasadami na końcach. */
function Kosc({ a, b, w, c }: { a: Pt; b: Pt; w: number; c: string }) {
  const r = w * 0.74;
  return (
    <g>
      <line x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={K.cien} strokeWidth={w + 2.4} strokeLinecap="round" />
      <circle cx={a[0]} cy={a[1]} r={r + 1.2} fill={K.cien} />
      <circle cx={b[0]} cy={b[1]} r={r + 1.2} fill={K.cien} />
      <line x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={c} strokeWidth={w} strokeLinecap="round" />
      <circle cx={a[0]} cy={a[1]} r={r} fill={c} />
      <circle cx={b[0]} cy={b[1]} r={r} fill={c} />
    </g>
  );
}
/** Łańcuszek kości (palec): kolejne punkty to stawy. */
function Palec({ pts, w, c }: { pts: Pt[]; w: number; c: string }) {
  return (
    <g>
      {pts.slice(0, -1).map((p, i) => (
        <Kosc key={i} a={p} b={pts[i + 1]!} w={w} c={c} />
      ))}
    </g>
  );
}
function Kostki({ pts, r, c }: { pts: Pt[]; r: number; c: string }) {
  return (
    <g>
      {pts.map((p, i) => (
        <circle key={i} cx={p[0]} cy={p[1]} r={r} fill={c} stroke={K.cien} strokeWidth={1.2} />
      ))}
    </g>
  );
}
function Pazur({ p, k, l, w = 5 }: { p: Pt; k: Pt; l: number; w?: number }) {
  // pazur od punktu `p` w kierunku wektora `k`
  const n = Math.hypot(k[0], k[1]) || 1;
  const ux = k[0] / n;
  const uy = k[1] / n;
  return <path d={`M${fx(p[0] - uy * w * 0.5)},${fx(p[1] + ux * w * 0.5)} Q${fx(p[0] + ux * l * 0.7 - uy * w * 0.2)},${fx(p[1] + uy * l * 0.7 + ux * w * 0.2)} ${fx(p[0] + ux * l)},${fx(p[1] + uy * l)} Q${fx(p[0] + ux * l * 0.5 + uy * w * 0.5)},${fx(p[1] + uy * l * 0.5 - ux * w * 0.5)} ${fx(p[0] + uy * w * 0.5)},${fx(p[1] - ux * w * 0.5)} Z`} fill={Z.rog} stroke="#5d5132" strokeWidth={1} strokeLinejoin="round" />;
}

interface Uklad {
  /** kości poza kończyną (łopatka) – tylko tło */
  inne?: ReactNode;
  ramie: ReactNode;
  przedramie: ReactNode;
  dlon: ReactNode;
}
function Kosci({ u }: { u: Uklad }) {
  return (
    <g>
      {u.inne && <g pointerEvents="none">{u.inne}</g>}
      <SvgPart id="dlon">{u.dlon}</SvgPart>
      <SvgPart id="przedramie">{u.przedramie}</SvgPart>
      <SvgPart id="ramie">{u.ramie}</SvgPart>
    </g>
  );
}

/* ───────────────────── cztery kończyny obok siebie (pole 138 × 168, bark u góry) ───────────────────── */

const SCHEMAT: Record<Zwierze, Uklad> = {
  wilk: {
    ramie: <Kosc a={[56, 10]} b={[84, 60]} w={9} c={K.ramie} />,
    przedramie: (
      <>
        <Kosc a={[92, 52]} b={[74, 120]} w={5} c={K.przedramie} />
        <Kosc a={[80, 64]} b={[64, 120]} w={6.5} c={K.przedramie} />
      </>
    ),
    dlon: (
      <>
        <Kostki
          pts={[
            [61, 127],
            [68, 128],
            [75, 127],
          ]}
          r={3.6}
          c={K.dlon}
        />
        {/* chodzi na palcach: kości śródręcza stoją pionowo */}
        <Palec pts={[[58, 133], [52, 152], [40, 160], [30, 163]]} w={3.4} c={K.dlon} />
        <Palec pts={[[63, 134], [59, 154], [47, 162], [37, 165]]} w={3.4} c={K.dlon} />
        <Palec pts={[[69, 134], [67, 154], [56, 162], [46, 165]]} w={3.4} c={K.dlon} />
        <Palec pts={[[75, 133], [75, 152], [65, 160], [56, 163]]} w={3.4} c={K.dlon} />
        <Palec pts={[[79, 131], [86, 142]]} w={2.6} c={K.dlon} />
        {[30, 37, 46, 56].map((x, i) => (
          <Pazur key={i} p={[x, i === 0 || i === 3 ? 163 : 165]} k={[-1, 0.35]} l={8} w={3.6} />
        ))}
      </>
    ),
  },
  kret: {
    ramie: <path d="M50,12 L88,12 L96,30 L86,48 L54,48 L44,30 Z" fill={K.ramie} stroke={K.cien} strokeWidth={1.4} strokeLinejoin="round" />,
    przedramie: (
      <>
        <Kosc a={[60, 52]} b={[56, 86]} w={8} c={K.przedramie} />
        <Kosc a={[82, 46]} b={[78, 86]} w={9} c={K.przedramie} />
      </>
    ),
    dlon: (
      <>
        <Kostki
          pts={[
            [48, 95],
            [58, 96],
            [68, 97],
            [78, 96],
            [88, 95],
          ]}
          r={4.6}
          c={K.dlon}
        />
        {(
          [
            [[44, 104], [32, 122], [24, 134]],
            [[55, 106], [48, 126], [44, 140]],
            [[67, 107], [67, 128], [67, 143]],
            [[79, 106], [86, 126], [90, 140]],
            [[90, 104], [102, 122], [110, 134]],
          ] as Pt[][]
        ).map((pts, i) => (
          <g key={i}>
            <Pazur p={pts[2]!} k={[pts[2]![0] - pts[1]![0], pts[2]![1] - pts[1]![1]]} l={24} w={9} />
            <Palec pts={pts} w={6.4} c={K.dlon} />
          </g>
        ))}
      </>
    ),
  },
  nietoperz: {
    inne: <path d="M18,22 L52,60 L104,16 L134,48 L126,150 L96,152 L62,140 L22,112 Z" fill="rgba(255,255,255,0.06)" stroke="rgba(255,255,255,0.18)" strokeWidth={1.2} strokeLinejoin="round" />,
    ramie: <Kosc a={[18, 22]} b={[52, 60]} w={5.4} c={K.ramie} />,
    przedramie: (
      <>
        <Kosc a={[54, 54]} b={[82, 30]} w={2.4} c={K.przedramie} />
        <Kosc a={[52, 60]} b={[104, 16]} w={4.6} c={K.przedramie} />
      </>
    ),
    dlon: (
      <>
        <Kostki
          pts={[
            [105, 15],
            [109, 19],
          ]}
          r={3.2}
          c={K.dlon}
        />
        {/* kciuk krótki, z pazurem; cztery palce bardzo wydłużone – rozpinają błonę lotną */}
        <Pazur p={[110, 4]} k={[0.3, -1]} l={8} w={3.4} />
        <Palec pts={[[107, 12], [110, 4]]} w={2.6} c={K.dlon} />
        <Palec pts={[[110, 18], [134, 48]]} w={2.6} c={K.dlon} />
        <Palec pts={[[110, 20], [128, 76], [126, 150]]} w={2.8} c={K.dlon} />
        <Palec pts={[[108, 22], [104, 86], [96, 152]]} w={2.8} c={K.dlon} />
        <Palec pts={[[106, 22], [82, 84], [62, 140]]} w={2.8} c={K.dlon} />
      </>
    ),
  },
  delfin: {
    inne: <path d={gladka([[42, 8], [92, 10], [110, 52], [104, 112], [86, 160], [72, 164], [56, 122], [40, 62]], true)} fill="rgba(255,255,255,0.06)" stroke="rgba(255,255,255,0.18)" strokeWidth={1.2} />,
    ramie: <Kosc a={[68, 14]} b={[68, 36]} w={17} c={K.ramie} />,
    przedramie: (
      <>
        <Kosc a={[58, 54]} b={[56, 72]} w={12} c={K.przedramie} />
        <Kosc a={[80, 54]} b={[80, 70]} w={11} c={K.przedramie} />
      </>
    ),
    dlon: (
      <>
        <Kostki
          pts={[
            [50, 88],
            [60, 89],
            [70, 89],
            [80, 88],
            [89, 86],
          ]}
          r={4.8}
          c={K.dlon}
        />
        {/* palce z wielu drobnych kości – usztywniają płetwę */}
        <Kostki pts={[[48, 99], [47, 108]]} r={3.6} c={K.dlon} />
        <Kostki pts={[[58, 100], [59, 110], [61, 120], [64, 130], [67, 140], [70, 149], [73, 157]]} r={3.6} c={K.dlon} />
        <Kostki pts={[[68, 100], [70, 110], [73, 120], [76, 129], [79, 138], [81, 146]]} r={3.6} c={K.dlon} />
        <Kostki pts={[[78, 99], [82, 108], [86, 117], [89, 126]]} r={3.6} c={K.dlon} />
        <Kostki pts={[[88, 97], [93, 105]]} r={3.6} c={K.dlon} />
      </>
    ),
  },
};

/* ───────────────────── sylwetki (pole 600 × 290) ───────────────────── */

const FUTRO = { wilk: "#8f8b90", wilkCien: "#66636c", wilkJasny: "#c2bcb0", kret: "#5f5c69", roz: "#d6a3a0", nietoperz: "#7b6a62", blona: "#5d525c", delfin: "#7f8da1", delfinJasny: "#cdd3da" } as const;

const WILK_TULOW = gladka(
  [
    [36, 130, 1],
    [44, 120],
    [70, 112],
    [96, 100],
    [112, 88],
    [122, 80],
    [130, 50, 1],
    [146, 78],
    [164, 88],
    [188, 82],
    [212, 72],
    [250, 78],
    [300, 82],
    [350, 82],
    [396, 84],
    [428, 92],
    [446, 112],
    [448, 140],
    [436, 168],
    [404, 176],
    [374, 152],
    [322, 170],
    [272, 186],
    [228, 196],
    [196, 188],
    [176, 162],
    [166, 140],
    [150, 132],
    [128, 136],
    [108, 142],
    [84, 146],
    [58, 146],
    [42, 140],
  ],
  true,
);
const WILK_PRZEDNIA = gladka(
  [
    [186, 150],
    [188, 196],
    [186, 236],
    [184, 262],
    [172, 274],
    [168, 280, 1],
    [204, 280, 1],
    [202, 262],
    [204, 238],
    [212, 200],
    [224, 176],
    [220, 154],
  ],
  true,
);
const WILK_TYLNA = gladka(
  [
    [392, 120],
    [386, 160],
    [392, 190],
    [410, 216],
    [424, 236],
    [420, 262],
    [408, 274],
    [404, 280, 1],
    [440, 280, 1],
    [438, 262],
    [448, 230],
    [436, 208],
    [444, 176],
    [448, 140],
    [430, 110],
  ],
  true,
);
const WILK_OGON = gladka(
  [
    [438, 98],
    [466, 116],
    [490, 166],
    [492, 232, 1],
    [468, 208],
    [452, 160],
    [438, 126],
  ],
  true,
);

function Wilk() {
  const kontur = { stroke: Z.linia, strokeWidth: 1.8, strokeLinejoin: "round" as const };
  return (
    <g>
      <defs>
        <clipPath id="ssak-wilk">
          <path d={WILK_TULOW} />
        </clipPath>
      </defs>
      <line x1={20} y1={281} x2={580} y2={281} stroke={Z.ziemia} strokeWidth={3} strokeLinecap="round" opacity={0.8} />
      <SvgPart id="sylwetka" anchor={[320, 60]}>
        {/* nogi dalsze */}
        <path d={WILK_PRZEDNIA} transform="translate(-30 0)" fill={FUTRO.wilkCien} {...kontur} strokeOpacity={0.6} />
        <path d={WILK_TYLNA} transform="translate(-34 0)" fill={FUTRO.wilkCien} {...kontur} strokeOpacity={0.6} />
        <path d={WILK_OGON} fill={FUTRO.wilk} {...kontur} />
        <path d={WILK_TYLNA} fill={FUTRO.wilk} {...kontur} />
        <path d={WILK_TULOW} fill={FUTRO.wilk} {...kontur} />
        <g clipPath="url(#ssak-wilk)" pointerEvents="none">
          {/* ciemniejszy grzbiet, jaśniejszy pysk, pierś i brzuch */}
          <path d="M112,84 Q170,70 212,62 Q300,70 400,74 Q440,84 452,112 Q400,100 300,100 Q220,96 170,104 Z" fill={FUTRO.wilkCien} opacity={0.75} />
          <path d="M30,134 Q80,128 112,132 Q150,128 170,150 Q200,176 300,168 Q360,158 410,176 L410,200 L30,200 Z" fill={FUTRO.wilkJasny} opacity={0.7} />
        </g>
        <path d={WILK_PRZEDNIA} fill={FUTRO.wilk} {...kontur} />
        <g pointerEvents="none">
          {/* ucho, oko, nos, pysk */}
          <path d="M126,78 L131,60 L140,78 Z" fill={FUTRO.wilkCien} />
          <path d="M100,103 l9,-3" stroke={Z.ciemny} strokeWidth={4} strokeLinecap="round" />
          <ellipse cx={40} cy={130} rx={5.5} ry={4.5} fill={Z.ciemny} />
          <path d="M44,139 Q72,140 98,133" fill="none" stroke={Z.ciemny} strokeWidth={1.8} strokeLinecap="round" />
          {/* sierść */}
          <path d="M150,112 l-5,9 M160,120 l-5,9 M170,130 l-4,9 M236,184 l-3,7 M262,180 l-3,7 M290,176 l-3,7 M318,172 l-3,7 M462,150 l5,9 M470,176 l4,9" stroke={FUTRO.wilkCien} strokeWidth={1.8} strokeLinecap="round" />
        </g>
      </SvgPart>
      <Kosci
        u={{
          inne: <path d={gladka([[200, 88], [216, 86], [222, 96], [190, 140, 1], [176, 134, 1]], true)} fill={K.inne} fillOpacity={0.32} stroke={K.inne} strokeOpacity={0.55} strokeWidth={1.2} strokeLinejoin="round" />,
          ramie: <Kosc a={[178, 138]} b={[212, 176]} w={8} c={K.ramie} />,
          przedramie: (
            <>
              <Kosc a={[222, 168]} b={[200, 236]} w={4} c={K.przedramie} />
              <Kosc a={[208, 182]} b={[192, 236]} w={5.4} c={K.przedramie} />
            </>
          ),
          dlon: (
            <>
              <Kostki
                pts={[
                  [190, 243],
                  [198, 243],
                ]}
                r={3.2}
                c={K.dlon}
              />
              <Palec pts={[[189, 248], [187, 266], [176, 275]]} w={3} c={K.dlon} />
              <Palec pts={[[197, 248], [197, 266], [186, 276]]} w={3} c={K.dlon} />
            </>
          ),
        }}
      />
    </g>
  );
}

const KRET_CIALO = gladka(
  [
    [108, 150],
    [140, 128],
    [190, 104],
    [270, 92],
    [360, 96],
    [430, 112],
    [480, 140],
    [496, 170],
    [482, 198],
    [440, 214],
    [360, 222],
    [270, 224],
    [200, 220],
    [150, 206],
    [116, 188],
    [104, 170],
  ],
  true,
);
const KRET_DLON = gladka(
  [
    [150, 190],
    [186, 192],
    [192, 222],
    [170, 246],
    [134, 250],
    [108, 232],
    [112, 206],
  ],
  true,
);

function Kret() {
  const pazury: [Pt, Pt][] = [
    [
      [110, 214],
      [-1, 0.1],
    ],
    [
      [112, 232],
      [-1, 0.45],
    ],
    [
      [126, 246],
      [-0.75, 0.75],
    ],
    [
      [146, 252],
      [-0.4, 1],
    ],
    [
      [166, 248],
      [-0.05, 1],
    ],
  ];
  return (
    <g>
      {/* korytarz w ziemi */}
      <g pointerEvents="none">
        <path d="M0,0 L600,0 L600,64 Q300,48 60,70 Q24,150 60,250 Q300,262 600,250 L600,290 L0,290 Z" fill={Z.ziemia} opacity={0.42} />
        {[
          [40, 30],
          [130, 22],
          [240, 34],
          [360, 20],
          [470, 36],
          [560, 24],
          [20, 150],
          [30, 220],
          [120, 274],
          [260, 278],
          [400, 272],
          [530, 276],
        ].map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r={3 + (i % 3)} fill={Z.ziemia} opacity={0.9} />
        ))}
      </g>
      <SvgPart id="sylwetka" anchor={[330, 70]}>
        {/* ogon, tylna stopa */}
        <path d="M492,168 Q514,160 534,164" fill="none" stroke={FUTRO.roz} strokeWidth={7} strokeLinecap="round" />
        <path d="M430,210 Q436,232 452,238 L474,240 Q470,228 452,224 Z" fill={FUTRO.roz} stroke={Z.linia} strokeWidth={1.4} strokeLinejoin="round" />
        <path d={KRET_CIALO} fill={FUTRO.kret} stroke={Z.linia} strokeWidth={1.8} />
        {/* ryjek, wąsy czuciowe, maleńkie oko; małżowin usznych brak */}
        <path d="M110,148 Q84,156 70,168 Q84,180 106,184 Q100,166 110,148 Z" fill={FUTRO.roz} stroke={Z.linia} strokeWidth={1.6} strokeLinejoin="round" />
        <g pointerEvents="none">
          <circle cx={72} cy={168} r={2.4} fill={Z.ciemny} />
          <path d="M92,160 l-22,-14 M94,166 l-26,-4 M94,176 l-24,10" stroke={Z.linia} strokeWidth={1.2} strokeLinecap="round" opacity={0.8} />
          <circle cx={132} cy={154} r={2.2} fill="#d5d8e4" />
          {/* krótkie, aksamitne futro */}
          {Array.from({ length: 16 }, (_, i) => (
            <path key={i} d={`M${176 + i * 19},${106 + ((i * 7) % 5) + Math.abs(i - 8) * 1.2} l${i % 2 ? 4 : -4},-6`} stroke="#8d8a9c" strokeWidth={1.6} strokeLinecap="round" />
          ))}
        </g>
        {/* dłoń jak łopata, wywinięta na zewnątrz */}
        {pazury.map(([p, k], i) => (
          <Pazur key={i} p={p} k={k} l={34} w={12} />
        ))}
        <path d={KRET_DLON} fill={FUTRO.roz} stroke={Z.linia} strokeWidth={1.8} />
      </SvgPart>
      <Kosci
        u={{
          ramie: <Kosc a={[196, 176]} b={[178, 196]} w={12} c={K.ramie} />,
          przedramie: (
            <>
              <Kosc a={[174, 200]} b={[160, 214]} w={5} c={K.przedramie} />
              <Kosc a={[180, 206]} b={[166, 220]} w={5.4} c={K.przedramie} />
            </>
          ),
          dlon: (
            <>
              <Kostki
                pts={[
                  [154, 216],
                  [158, 222],
                  [163, 227],
                ]}
                r={3.2}
                c={K.dlon}
              />
              <Palec pts={[[149, 213], [116, 214]]} w={3.6} c={K.dlon} />
              <Palec pts={[[149, 219], [118, 230]]} w={3.6} c={K.dlon} />
              <Palec pts={[[153, 225], [130, 242]]} w={3.6} c={K.dlon} />
              <Palec pts={[[158, 230], [148, 247]]} w={3.6} c={K.dlon} />
              <Palec pts={[[164, 232], [166, 245]]} w={3.6} c={K.dlon} />
            </>
          ),
        }}
      />
    </g>
  );
}

const BLONA = "M318,116 Q380,98 452,64 Q522,72 586,124 Q550,152 528,202 Q484,198 446,224 Q388,216 338,242 L320,190 Z";
const lewo = "translate(600 0) scale(-1 1)";

function Nietoperz() {
  const cienkie = { fill: "none", stroke: "#b9b6cc", strokeOpacity: 0.55, strokeWidth: 2, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  return (
    <g>
      <SvgPart id="sylwetka" anchor={[300, 262]}>
        {/* błona lotna rozpięta między palcami, bokiem ciała i tylnymi nogami */}
        <path d={BLONA} fill={FUTRO.blona} fillOpacity={0.85} stroke={Z.linia} strokeWidth={1.8} strokeLinejoin="round" />
        <path d={BLONA} transform={lewo} fill={FUTRO.blona} fillOpacity={0.85} stroke={Z.linia} strokeWidth={1.8} strokeLinejoin="round" />
        <path d="M320,190 L338,242 Q300,262 262,242 L280,190 Z" fill={FUTRO.blona} fillOpacity={0.85} stroke={Z.linia} strokeWidth={1.8} strokeLinejoin="round" />
        <g pointerEvents="none">
          {/* lewe skrzydło: kości widać jako zgrubienia pod błoną */}
          <g transform={lewo}>
            <path d="M322,122 L380,156 L452,66 L528,88 M452,66 L536,94 L584,124 M452,66 L502,134 L528,200 M452,66 L454,150 L446,222 M452,66 L458,48" {...cienkie} />
          </g>
          <path d="M312,192 L338,240 M288,192 L262,240 M300,196 L300,254" {...cienkie} />
        </g>
        {/* tułów, głowa, duże małżowiny uszne */}
        <path d="M287,92 Q268,62 276,34 Q296,52 299,84 Z" fill={FUTRO.nietoperz} stroke={Z.linia} strokeWidth={1.6} strokeLinejoin="round" />
        <path d="M313,92 Q332,62 324,34 Q304,52 301,84 Z" fill={FUTRO.nietoperz} stroke={Z.linia} strokeWidth={1.6} strokeLinejoin="round" />
        <ellipse cx={300} cy={156} rx={25} ry={45} fill={FUTRO.nietoperz} stroke={Z.linia} strokeWidth={1.8} />
        <circle cx={300} cy={102} r={19} fill={FUTRO.nietoperz} stroke={Z.linia} strokeWidth={1.8} />
        <g pointerEvents="none">
          <circle cx={293} cy={99} r={2.4} fill={Z.ciemny} />
          <circle cx={307} cy={99} r={2.4} fill={Z.ciemny} />
          <ellipse cx={300} cy={109} rx={3.4} ry={2.4} fill={Z.ciemny} />
          <path d="M290,132 l-3,7 M300,128 l0,8 M310,132 l3,7 M292,156 l-3,7 M308,156 l3,7 M300,172 l0,8" stroke="#a8958a" strokeWidth={1.6} strokeLinecap="round" />
        </g>
      </SvgPart>
      <Kosci
        u={{
          ramie: <Kosc a={[322, 122]} b={[380, 156]} w={6} c={K.ramie} />,
          przedramie: (
            <>
              <Kosc a={[384, 148]} b={[420, 106]} w={2.6} c={K.przedramie} />
              <Kosc a={[380, 156]} b={[452, 68]} w={5} c={K.przedramie} />
            </>
          ),
          dlon: (
            <>
              <Kostki
                pts={[
                  [453, 66],
                  [458, 70],
                ]}
                r={3.4}
                c={K.dlon}
              />
              <Pazur p={[459, 48]} k={[0.2, -1]} l={9} w={3.6} />
              <Palec pts={[[455, 62], [459, 48]]} w={2.8} c={K.dlon} />
              <Palec pts={[[460, 68], [528, 88]]} w={2.8} c={K.dlon} />
              <Palec pts={[[460, 70], [536, 94], [582, 124]]} w={3} c={K.dlon} />
              <Palec pts={[[458, 73], [502, 134], [527, 198]]} w={3} c={K.dlon} />
              <Palec pts={[[455, 74], [454, 150], [446, 220]]} w={3} c={K.dlon} />
            </>
          ),
        }}
      />
    </g>
  );
}

const DELFIN_CIALO = gladka(
  [
    [26, 172, 1],
    [56, 160],
    [84, 152],
    [104, 126],
    [150, 106],
    [220, 96],
    [286, 96],
    [322, 62],
    [352, 34, 1],
    [350, 72],
    [366, 102],
    [430, 118],
    [490, 142],
    [528, 148],
    [568, 116, 1],
    [556, 154],
    [578, 192, 1],
    [530, 168],
    [492, 166],
    [430, 190],
    [360, 210],
    [280, 220],
    [200, 216],
    [140, 202],
    [96, 186],
    [60, 180],
  ],
  true,
);
const DELFIN_PLETWA = gladka(
  [
    [170, 198],
    [198, 204],
    [216, 228],
    [242, 258],
    [264, 278, 1],
    [238, 271],
    [206, 252],
    [180, 226],
  ],
  true,
);

function Delfin() {
  return (
    <g>
      <defs>
        <clipPath id="ssak-delfin">
          <path d={DELFIN_CIALO} />
        </clipPath>
      </defs>
      {/* powierzchnia wody */}
      <path d="M0,12 q25,-9 50,0 t50,0 t50,0 t50,0 t50,0 t50,0 t50,0 t50,0 t50,0 t50,0 t50,0 t50,0" fill="none" stroke={Z.woda} strokeWidth={2.5} opacity={0.7} pointerEvents="none" />
      <rect x={0} y={12} width={600} height={278} fill={Z.woda} opacity={0.07} pointerEvents="none" />
      <SvgPart id="sylwetka" anchor={[420, 90]}>
        <path d={DELFIN_CIALO} fill={FUTRO.delfin} stroke={Z.linia} strokeWidth={1.8} strokeLinejoin="round" />
        <g clipPath="url(#ssak-delfin)" pointerEvents="none">
          <path d="M20,176 Q70,176 120,180 Q200,190 300,192 Q420,186 500,158 L600,170 L600,240 L20,240 Z" fill={FUTRO.delfinJasny} opacity={0.8} />
        </g>
        <g pointerEvents="none">
          <circle cx={122} cy={166} r={4} fill={Z.ciemny} />
          <path d="M28,174 Q72,180 112,176" fill="none" stroke={Z.ciemny} strokeWidth={1.8} strokeLinecap="round" />
          {/* nozdrze na szczycie głowy */}
          <path d="M152,106 q6,-4 12,0" fill="none" stroke={Z.ciemny} strokeWidth={2.4} strokeLinecap="round" />
        </g>
        <path d={DELFIN_PLETWA} fill={FUTRO.delfin} stroke={Z.linia} strokeWidth={1.8} strokeLinejoin="round" />
      </SvgPart>
      <Kosci
        u={{
          ramie: <Kosc a={[184, 205]} b={[194, 219]} w={10} c={K.ramie} />,
          przedramie: (
            <>
              <Kosc a={[192, 229]} b={[202, 240]} w={6.4} c={K.przedramie} />
              <Kosc a={[203, 221]} b={[212, 233]} w={6} c={K.przedramie} />
            </>
          ),
          dlon: (
            <>
              <Kostki
                pts={[
                  [206, 248],
                  [213, 244],
                  [219, 239],
                ]}
                r={3.2}
                c={K.dlon}
              />
              <Kostki pts={[[211, 254], [217, 259], [224, 263], [231, 267], [238, 270], [246, 273]]} r={2.8} c={K.dlon} />
              <Kostki pts={[[218, 250], [225, 255], [232, 259], [239, 263]]} r={2.8} c={K.dlon} />
              <Kostki pts={[[224, 245], [231, 250]]} r={2.8} c={K.dlon} />
            </>
          ),
        }}
      />
    </g>
  );
}

function WidokKonczyn({ zwierze, wybierz }: { zwierze: Zwierze; wybierz: (z: Zwierze) => void }) {
  const o = OPIS[zwierze];
  const bw = 138;
  const by = 348;
  const legenda: [string, string, string][] = [
    ["ramie", "ramię", K.ramie],
    ["przedramie", "przedramię", K.przedramie],
    ["dlon", "dłoń z palcami", K.dlon],
  ];
  const lx = [14, 136, 326];
  return (
    <>
      <g>
        {zwierze === "wilk" && <Wilk />}
        {zwierze === "kret" && <Kret />}
        {zwierze === "nietoperz" && <Nietoperz />}
        {zwierze === "delfin" && <Delfin />}
      </g>
      <Napis x={16} y={zwierze === "delfin" || zwierze === "kret" ? 46 : 34} size={28} weight={700}>
        {`${o.nazwa} · ${o.ruch}`}
      </Napis>

      {/* legenda kolorów kości */}
      {legenda.map(([id, nazwa, kolor], i) => (
        <SvgPart key={id} id={id}>
          <rect x={lx[i]! - 4} y={300} width={i === 2 ? 240 : i === 1 ? 184 : 116} height={36} fill="transparent" />
          <circle cx={lx[i]! + 9} cy={318} r={9} fill={kolor} />
          <Napis x={lx[i]! + 24} y={327} size={26}>
            {nazwa}
          </Napis>
        </SvgPart>
      ))}

      {ZWIERZETA.map((z, i) => {
        const x = 12 + i * 146;
        const on = z === zwierze;
        return (
          <g
            key={z}
            role="button"
            tabIndex={0}
            aria-label={`${OPIS[z].nazwa}: kości kończyny przedniej`}
            style={{ cursor: "pointer" }}
            onClick={() => wybierz(z)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                wybierz(z);
              }
            }}
          >
            <rect x={x} y={by} width={bw} height={204} rx={14} fill={B.panel} stroke={on ? Z.akcent : B.line} strokeWidth={on ? 2.6 : 2} />
            <g transform={`translate(${x} ${by + 4})`}>
              <Kosci u={SCHEMAT[z]} />
            </g>
            <Napis x={x + bw / 2} y={by + 196} anchor="middle" size={25} weight={on ? 700 : 400} color={on ? B.text : B.muted}>
              {OPIS[z].nazwa}
            </Napis>
          </g>
        );
      })}
    </>
  );
}

/* ───────────────────── przekrój skóry ───────────────────── */

type Skora = "wlos" | "gruczol-lojowy" | "gruczol-potowy" | "gruczol-zapachowy" | "gruczol-mlekowy" | "tluszcz";
const SKORA: readonly Skora[] = ["wlos", "gruczol-lojowy", "gruczol-potowy", "gruczol-zapachowy", "gruczol-mlekowy", "tluszcz"];
const SKORA_OPIS: Record<Skora, string> = {
  wlos: "włosy – między nimi ogrzane powietrze",
  "gruczol-lojowy": "gruczoł łojowy – łój natłuszcza włos",
  "gruczol-potowy": "gruczoł potowy – pot paruje i chłodzi",
  "gruczol-zapachowy": "gruczoł zapachowy – sygnał dla innych",
  "gruczol-mlekowy": "gruczoł mlekowy – mleko dla młodych",
  tluszcz: "warstwa tłuszczu – chroni przed zimnem",
};
const Y0 = 150; // powierzchnia skóry
const Y1 = 174; // koniec naskórka
const Y2 = 392; // koniec skóry właściwej
const Y3 = 500; // koniec warstwy tłuszczu

function Wlos({ x, dx, lojowy, sw }: { x: number; dx: number; lojowy: boolean; sw: (id: string) => boolean }) {
  // mieszek włosowy schodzi skośnie w głąb skóry; włos wyrasta z cebulki na dnie
  const cebulka: Pt = [x + dx * 0.9, Y0 + 176];
  const ujscie: Pt = [x, Y0];
  const koniec: Pt = [x - dx * 0.7, 18];
  const a = sw("wlos");
  return (
    <g>
      <path d={`M${ujscie[0] - 9},${Y0} L${cebulka[0] - 12},${cebulka[1] - 8} Q${cebulka[0]},${cebulka[1] + 18} ${cebulka[0] + 12},${cebulka[1] - 8} L${ujscie[0] + 9},${Y0}`} fill="#7a5a56" stroke={Z.skoraCien} strokeWidth={1.6} strokeLinejoin="round" />
      <path d={`M${cebulka[0]},${cebulka[1]} L${ujscie[0]},${ujscie[1]} L${koniec[0]},${koniec[1]}`} fill="none" stroke={a ? Z.akcent : "#3a3340"} strokeWidth={8.5} strokeLinecap="round" strokeLinejoin="round" />
      <path d={`M${cebulka[0]},${cebulka[1]} L${ujscie[0]},${ujscie[1]} L${koniec[0]},${koniec[1]}`} fill="none" stroke={sw("gruczol-lojowy") && lojowy ? Z.pokarm : "#b9a48c"} strokeWidth={5.5} strokeLinecap="round" strokeLinejoin="round" />
      <circle cx={cebulka[0]} cy={cebulka[1]} r={7} fill="#b9a48c" stroke={a ? Z.akcent : "#3a3340"} strokeWidth={1.6} />
    </g>
  );
}

function WidokSkory({ pokaz }: { pokaz: Skora }) {
  const scene = useScene();
  const wyb = scene.active ?? scene.focus;
  const sw = (id: string) => (wyb != null ? wyb === id : pokaz === id);
  const k = (id: string, zwykly: string) => (sw(id) ? Z.akcent : zwykly);
  const g = (id: string, zwykla = 1.8) => (sw(id) ? 3.4 : zwykla);
  const x0 = 14;
  const x1 = 586;
  const wlosy: [number, number][] = [
    [70, 26],
    [226, 24],
    [332, 24],
  ];
  // wybrzuszenie skóry: brodawka gruczołu mlekowego
  const powierzchnia = `M${x0},${Y0} L420,${Y0} Q446,${Y0 - 2} 456,${Y0 - 26} Q470,${Y0 - 50} 490,${Y0 - 50} Q510,${Y0 - 50} 524,${Y0 - 26} Q534,${Y0 - 2} 560,${Y0} L${x1},${Y0}`;
  return (
    <>
      <defs>
        <clipPath id="ssak-skora">
          <rect x={x0} y={8} width={x1 - x0} height={Y3 - 8} rx={12} />
        </clipPath>
        <linearGradient id="ssak-powietrze" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={Z.powietrze} stopOpacity={0} />
          <stop offset="0.45" stopColor={Z.powietrze} stopOpacity={1} />
          <stop offset="1" stopColor={Z.powietrze} stopOpacity={1} />
        </linearGradient>
      </defs>
      <g clipPath="url(#ssak-skora)">
        {/* warstwa powietrza zatrzymana między włosami */}
        <rect x={x0} y={40} width={x1 - x0} height={Y0 - 40} fill="url(#ssak-powietrze)" opacity={sw("wlos") ? 0.42 : 0.14} pointerEvents="none" />
        {/* dalsze włosy futra */}
        <path d={[36, 112, 150, 186, 268, 296, 372, 404].map((x, i) => `M${x},${Y0} L${x - 20 - (i % 3) * 3},${22 + (i % 4) * 9}`).join(" ")} fill="none" stroke={sw("wlos") ? Z.akcent : "#8d7c6c"} strokeOpacity={sw("wlos") ? 0.55 : 0.7} strokeWidth={3.4} strokeLinecap="round" pointerEvents="none" />
        {/* tłuszcz */}
        <SvgPart id="tluszcz" anchor={[60, Y2 + 54]}>
          <rect x={x0} y={Y2} width={x1 - x0} height={Y3 - Y2} fill={Z.tluszcz} fillOpacity={0.75} />
          {Array.from({ length: 3 }, (_, r) =>
            Array.from({ length: 13 }, (_, c) => (
              <ellipse key={`${r}-${c}`} cx={x0 + 24 + c * 46 + (r % 2) * 23} cy={Y2 + 20 + r * 36} rx={21} ry={16} fill={Z.tluszcz} stroke={k("tluszcz", "#a8904e")} strokeWidth={sw("tluszcz") ? 2.4 : 1.4} />
            )),
          )}
        </SvgPart>
        {/* skóra właściwa i naskórek */}
        <path d={`${powierzchnia} L${x1},${Y2} L${x0},${Y2} Z`} fill={Z.skora} pointerEvents="none" />
        <path d={powierzchnia} fill="none" stroke={Z.skoraCien} strokeWidth={22} strokeLinejoin="round" pointerEvents="none" transform="translate(0 11)" opacity={0.75} />
        <path d={powierzchnia} fill="none" stroke="#e6c9bd" strokeWidth={2.4} pointerEvents="none" />

        {/* gruczoł mlekowy: pęcherzyki wytwarzają mleko, przewody prowadzą do brodawki */}
        <SvgPart id="gruczol-mlekowy" anchor={[548, 240]}>
          {[
            [440, 300, 452, 232],
            [470, 340, 478, 250],
            [512, 340, 502, 250],
            [544, 300, 528, 232],
            [490, 372, 490, 262],
          ].map(([gx, gy, tx, ty], i) => (
            <g key={i}>
              <path d={`M${gx},${gy} Q${tx},${(gy! + ty!) / 2} ${tx},${ty} Q${(tx! + 490) / 2},${Y0 + 10} 490,${Y0 - 34}`} fill="none" stroke={k("gruczol-mlekowy", "#f2ead9")} strokeWidth={sw("gruczol-mlekowy") ? 4.4 : 3.4} strokeLinecap="round" />
              {[
                [-12, -4],
                [10, -8],
                [-4, 12],
                [14, 10],
                [0, 0],
              ].map(([ox, oy], j) => (
                <circle key={j} cx={gx! + ox!} cy={gy! + oy!} r={10} fill="#f2ead9" stroke={k("gruczol-mlekowy", "#a8926e")} strokeWidth={sw("gruczol-mlekowy") ? 2.2 : 1.3} />
              ))}
            </g>
          ))}
          {sw("gruczol-mlekowy") && <Kropla x={490} y={Y0 - 62} r={7} color="#f2ead9" />}
        </SvgPart>

        {/* gruczoł zapachowy: workowaty, uchodzi na powierzchnię */}
        <SvgPart id="gruczol-zapachowy" anchor={[392, 300]}>
          <path d={`M374,${Y0} L372,${Y0 + 60} Q346,${Y0 + 76} 346,${Y0 + 108} Q352,${Y0 + 146} 380,${Y0 + 146} Q408,${Y0 + 146} 414,${Y0 + 108} Q414,${Y0 + 76} 388,${Y0 + 60} L386,${Y0} Z`} fill="#a892c8" fillOpacity={0.8} stroke={k("gruczol-zapachowy", "#5a4a78")} strokeWidth={g("gruczol-zapachowy")} strokeLinejoin="round" />
          <path d={`M362,${Y0 + 96} q9,-10 18,0 t18,0 M360,${Y0 + 118} q10,-10 20,0 t20,0`} fill="none" stroke="#5a4a78" strokeWidth={1.4} />
          {sw("gruczol-zapachowy") &&
            [0, 1, 2].map((i) => <path key={i} d={`M${366 + i * 14},${Y0 - 14} q-8,-12 0,-24 t0,-24 t0,-24`} fill="none" stroke="#a892c8" strokeWidth={2.6} strokeLinecap="round" opacity={0.9} />)}
        </SvgPart>

        {/* gruczoł potowy: zwinięta rurka i przewód do powierzchni skóry */}
        <SvgPart id="gruczol-potowy" anchor={[176, 356]}>
          <path d={`M148,${Y0} q10,24 0,48 t0,48 t0,48 q-2,14 -8,22`} fill="none" stroke={k("gruczol-potowy", "#3f6a7c")} strokeWidth={sw("gruczol-potowy") ? 9 : 7.6} strokeLinecap="round" />
          <path d={`M148,${Y0} q10,24 0,48 t0,48 t0,48 q-2,14 -8,22`} fill="none" stroke={Z.woda} strokeWidth={4.6} strokeLinecap="round" />
          <path d={`M140,${Y0 + 168} q-22,4 -18,22 q6,18 26,12 q18,-8 10,-24 q-10,-14 -22,-2 q-8,12 6,16 q10,0 8,-10`} fill="none" stroke={k("gruczol-potowy", "#3f6a7c")} strokeWidth={sw("gruczol-potowy") ? 9 : 7.6} strokeLinecap="round" strokeLinejoin="round" />
          <path d={`M140,${Y0 + 168} q-22,4 -18,22 q6,18 26,12 q18,-8 10,-24 q-10,-14 -22,-2 q-8,12 6,16 q10,0 8,-10`} fill="none" stroke={Z.woda} strokeWidth={4.6} strokeLinecap="round" strokeLinejoin="round" />
          {sw("gruczol-potowy") && (
            <g>
              <Kropla x={148} y={Y0 - 6} r={6} />
              <Kropla x={130} y={Y0 - 4} r={4.5} opacity={0.85} />
              <Kropla x={166} y={Y0 - 4} r={4.5} opacity={0.85} />
              <Strzalka x1={136} y1={Y0 - 24} x2={128} y2={Y0 - 78} color={Z.woda} w={3} dash="5 5" />
              <Strzalka x1={160} y1={Y0 - 24} x2={170} y2={Y0 - 78} color={Z.woda} w={3} dash="5 5" />
            </g>
          )}
        </SvgPart>

        {/* gruczoł łojowy: przy włosie, uchodzi do mieszka */}
        <SvgPart id="gruczol-lojowy" anchor={[120, 250]}>
          <path d={`M80,${Y0 + 40} Q106,${Y0 + 34} 122,${Y0 + 52} Q136,${Y0 + 78} 120,${Y0 + 98} Q102,${Y0 + 112} 86,${Y0 + 98} Q94,${Y0 + 72} 80,${Y0 + 40} Z`} fill={Z.pokarm} fillOpacity={0.9} stroke={k("gruczol-lojowy", "#8a6f2a")} strokeWidth={g("gruczol-lojowy")} strokeLinejoin="round" />
          <path d={`M100,${Y0 + 54} q10,10 4,22 M112,${Y0 + 78} q-10,8 -18,4`} fill="none" stroke="#8a6f2a" strokeWidth={1.3} />
        </SvgPart>

        <SvgPart id="wlos" anchor={[40, 60]}>
          {wlosy.map(([x, dx], i) => (
            <Wlos key={x} x={x} dx={dx} lojowy={i === 0} sw={sw} />
          ))}
        </SvgPart>
      </g>
      <rect x={x0} y={8} width={x1 - x0} height={Y3 - 8} rx={12} fill="none" stroke={B.line} strokeWidth={2} pointerEvents="none" />
      <Napis x={x1 - 12} y={Y3 - 14} anchor="end" size={25} color="#4a3d1c" weight={700}>
        tłuszcz
      </Napis>
      <Napis x={VB.W / 2} y={542} anchor="middle" size={25} weight={700}>
        {SKORA_OPIS[pokaz]}
      </Napis>
    </>
  );
}

export default function SsakCechyIKonczyny() {
  const scene = useScene();
  const widok = useSceneValue<string>("widok", "konczyny") === "skora" ? "skora" : "konczyny";
  const zwIn = useSceneValue<string>("zwierze", "wilk");
  const zwierze: Zwierze = (ZWIERZETA as readonly string[]).includes(zwIn) ? (zwIn as Zwierze) : "wilk";
  const pokazIn = useSceneValue<string>("pokaz", "wlos");
  const pokaz: Skora = (SKORA as readonly string[]).includes(pokazIn) ? (pokazIn as Skora) : "wlos";

  // skóra: wybór elementu z listy przestawia przyciski pod sceną
  const pokazRef = useRef(pokaz);
  pokazRef.current = pokaz;
  const setValue = useRef(scene.setValue);
  setValue.current = scene.setValue;
  useEffect(() => {
    const a = scene.active;
    if (widok === "skora" && a && (SKORA as readonly string[]).includes(a) && a !== pokazRef.current) setValue.current("pokaz", a);
  }, [scene.active, widok]);

  return (
    <SvgStage
      viewBox={`0 0 ${VB.W} ${VB.H}`}
      role="img"
      aria-label={
        widok === "konczyny"
          ? `${OPIS[zwierze].nazwa}: kończyna przednia przystosowana do tego, co robi zwierzę (${OPIS[zwierze].ruch}). Te same kości – ramię, przedramię i dłoń – w czterech kształtach: wilk, kret, nietoperz, delfin.`
          : `Przekrój skóry ssaka. ${SKORA_OPIS[pokaz]}.`
      }
    >
      {widok === "konczyny" ? (
        <WidokKonczyn
          zwierze={zwierze}
          wybierz={(z) => {
            if (z !== zwierze) scene.setValue("zwierze", z);
          }}
        />
      ) : (
        <WidokSkory pokaz={pokaz} />
      )}
    </SvgStage>
  );
}
