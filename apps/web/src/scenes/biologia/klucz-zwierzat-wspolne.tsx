/**
 * Rysunki do sceny `biologia/klucz-zwierzat` (SVG, bez three.js – plik pomocniczy, nie scena).
 *
 * Każdy okaz to schematyczny rysunek w ramce 300 × 200 (głowa zawsze po lewej). Rysunek dostaje zbiór cech
 * do podświetlenia (`hl`) i mnożnik grubości kresek (`k` – przy miniaturach kreski nie mogą zniknąć).
 * Cechy: szkielet (kręgosłup, rysowany przerywaną kreską „jak na prześwietleniu”), nogi (odnóża stawonogów),
 * noga (umięśniona noga mięczaka – to nie odnóże), cialo (podział ciała, pierścienie), czulki, skrzydla, muszla, glowa, pokrycie (łuski, skóra,
 * pióra, sierść), konczyny (płetwy, nogi, skrzydła kręgowców), oczy, postawa.
 * Kolory są stonowane i umowne; akcent (limonka) = cecha, o którą właśnie pyta klucz. Proporcje nie w skali.
 */
import type { ReactElement } from "react";
import { B } from "./svg-wspolne";

export type Cecha = "szkielet" | "nogi" | "noga" | "cialo" | "czulki" | "skrzydla" | "muszla" | "glowa" | "pokrycie" | "konczyny" | "oczy" | "postawa";
export type OkazId =
  | "dzdzownica"
  | "pszczola"
  | "pajak"
  | "rak"
  | "winniczek"
  | "szczezuja"
  | "okon"
  | "zaba"
  | "jaszczurka"
  | "wrobel"
  | "wilk"
  | "szympans"
  | "czlowiek";

export interface RysProps {
  hl: ReadonlySet<Cecha>;
  /** mnożnik grubości kresek (1 = pełny rozmiar) */
  k: number;
}

const HL = B.accent;
const LINIA = "#b9b6cc";

/** Kolory ciał – stonowane, „naturalne”, żeby okazy dało się rozpoznać. */
export const KZ = {
  dzdzownica: "#b98a86",
  siodelko: "#d9aaa2",
  pszczola: "#c9a75a",
  pszczolaPasy: "#5d4a2a",
  skrzydlo: "rgba(210,225,255,0.16)",
  pajak: "#9a8a72",
  rak: "#a07a66",
  muszla: "#b59a74",
  slimak: "#a89c8c",
  malz: "#857f6a",
  ryba: "#8fa37a",
  zaba: "#7fa06e",
  jaszczurka: "#8f9a6a",
  ptak: "#a58a6a",
  ptakJasny: "#cdbb9c",
  wilk: "#8d8a92",
  szympans: "#6f5f55",
  czlowiek: "#9f9bb3",
} as const;

function narzedzia({ hl, k }: RysProps) {
  const on = (c: Cecha) => hl.has(c);
  /** kontur (z wypełnieniem) */
  const ksztalt = (c: Cecha | null, kolor: string, op = 0.55) => {
    const a = c !== null && on(c);
    // cecha świeci limonkowym konturem, a wypełnienie zostaje „naturalne” – okaz da się rozpoznać
    return {
      fill: kolor,
      fillOpacity: op,
      stroke: a ? HL : LINIA,
      strokeWidth: (a ? 3.6 : 1.8) * k,
      strokeLinejoin: "round" as const,
    };
  };
  /** sama kreska (nogi, czułki) */
  const kreska = (c: Cecha | null, w = 2.6, kolor = LINIA) => {
    const a = c !== null && on(c);
    return {
      fill: "none",
      stroke: a ? HL : kolor,
      strokeWidth: (a ? w * 1.4 : w) * k,
      strokeLinecap: "round" as const,
      strokeLinejoin: "round" as const,
    };
  };
  /** kręgosłup kręgowca – widoczny tylko, gdy klucz o niego pyta */
  const kregoslup = (d: string) =>
    on("szkielet") ? <path d={d} fill="none" stroke={HL} strokeWidth={4 * k} strokeDasharray={`${7 * k} ${5 * k}`} strokeLinecap="round" /> : null;
  /** gruba kończyna jako wielokąt (nie kreska – inaczej w miniaturach puchnie) */
  const konczyna = (d: string, c: Cecha | null, kolor: string, op = 0.8) => <path d={d} {...ksztalt(c, kolor, op)} />;
  return { on, ksztalt, kreska, kregoslup, konczyna };
}

const lustro = (pts: [number, number][]) => pts.map(([x, y]) => [x, 200 - y] as [number, number]);
const linia = (pts: [number, number][]) => "M" + pts.map((p) => p.join(",")).join(" L");

/* ───────────── bezkręgowce ───────────── */

function Dzdzownica(p: RysProps) {
  const { kreska, on } = narzedzia(p);
  const n = 24;
  const pts = Array.from({ length: n }, (_, i) => {
    const x = 26 + i * 10.6;
    return [x, 104 + 24 * Math.sin(i * 0.36 - 0.5)] as [number, number];
  });
  const a = on("cialo");
  return (
    <g>
      {/* ciało: gruba, miękka „rurka” */}
      <path d={linia(pts)} fill="none" stroke={a ? HL : LINIA} strokeWidth={30} strokeLinecap="round" strokeLinejoin="round" />
      <path d={linia(pts)} fill="none" stroke={a ? "#3d3b2a" : KZ.dzdzownica} strokeWidth={30 - 4 * p.k} strokeLinecap="round" strokeLinejoin="round" />
      {/* siodełko */}
      <path d={linia(pts.slice(6, 10))} fill="none" stroke={KZ.siodelko} strokeWidth={33} strokeLinecap="butt" opacity={0.9} />
      {/* pierścienie (segmenty) */}
      {pts.slice(1, -1).map(([x, y], i) => {
        const [x0, y0] = pts[i]!;
        const [x1, y1] = pts[i + 2]!;
        const dx = x1 - x0;
        const dy = y1 - y0;
        const l = Math.hypot(dx, dy) || 1;
        const nx = (-dy / l) * 13;
        const ny = (dx / l) * 13;
        return <line key={i} x1={x - nx} y1={y - ny} x2={x + nx} y2={y + ny} {...kreska("cialo", 1.6, "rgba(40,30,30,0.55)")} />;
      })}
    </g>
  );
}

function Pszczola(p: RysProps) {
  const { ksztalt, kreska } = narzedzia(p);
  const nogi: [number, number][][] = [
    [[110, 86], [98, 60], [82, 48]],
    [[121, 84], [124, 54], [116, 34]],
    [[132, 86], [154, 58], [172, 44]],
  ];
  return (
    <g>
      {nogi.flatMap((n, i) => [
        <path key={`g${i}`} d={linia(n)} {...kreska("nogi")} />,
        <path key={`d${i}`} d={linia(lustro(n))} {...kreska("nogi")} />,
      ])}
      <path d="M64,92 L50,72 L36,66" {...kreska("czulki")} />
      <path d="M64,108 L50,128 L36,134" {...kreska("czulki")} />
      {/* odwłok z pasami, tułów, głowa */}
      <ellipse cx={186} cy={100} rx={50} ry={27} {...ksztalt("cialo", KZ.pszczola, 0.7)} />
      {[168, 188, 208].map((x) => (
        <path key={x} d={`M${x},${76 + Math.abs(x - 186) * 0.25} Q${x + 6},100 ${x},${124 - Math.abs(x - 186) * 0.25}`} fill="none" stroke={KZ.pszczolaPasy} strokeWidth={7} opacity={0.75} />
      ))}
      <ellipse cx={118} cy={100} rx={24} ry={19} {...ksztalt("cialo", KZ.pszczola, 0.55)} />
      <circle cx={75} cy={100} r={16} {...ksztalt("cialo", KZ.pszczola, 0.45)} />
      {/* dwie pary skrzydeł */}
      <ellipse cx={156} cy={58} rx={50} ry={16} transform="rotate(-14 156 58)" {...ksztalt("skrzydla", KZ.skrzydlo, 1)} />
      <ellipse cx={160} cy={74} rx={32} ry={10} transform="rotate(-4 160 74)" {...ksztalt("skrzydla", KZ.skrzydlo, 1)} />
      <ellipse cx={156} cy={142} rx={50} ry={16} transform="rotate(14 156 142)" {...ksztalt("skrzydla", KZ.skrzydlo, 1)} />
      <ellipse cx={160} cy={126} rx={32} ry={10} transform="rotate(4 160 126)" {...ksztalt("skrzydla", KZ.skrzydlo, 1)} />
    </g>
  );
}

function Pajak(p: RysProps) {
  const { ksztalt, kreska } = narzedzia(p);
  const nogi: [number, number][][] = [
    [[100, 86], [78, 48], [40, 26]],
    [[107, 82], [96, 38], [80, 10]],
    [[115, 82], [136, 38], [150, 10]],
    [[123, 86], [170, 50], [204, 30]],
  ];
  return (
    <g>
      {nogi.flatMap((n, i) => [
        <path key={`g${i}`} d={linia(n)} {...kreska("nogi", 2.8)} />,
        <path key={`d${i}`} d={linia(lustro(n))} {...kreska("nogi", 2.8)} />,
      ])}
      {/* nogogłaszczki – krótkie, to nie czułki */}
      <path d="M88,94 L74,88 L66,91" fill="none" stroke={KZ.pajak} strokeWidth={5 * p.k} strokeLinecap="round" />
      <path d="M88,106 L74,112 L66,109" fill="none" stroke={KZ.pajak} strokeWidth={5 * p.k} strokeLinecap="round" />
      <ellipse cx={184} cy={100} rx={46} ry={36} {...ksztalt("cialo", KZ.pajak, 0.7)} />
      {/* krzyż na odwłoku */}
      {[
        [170, 100],
        [184, 100],
        [198, 100],
        [184, 86],
        [184, 114],
        [212, 100],
      ].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={3.6} fill="#efe6d2" opacity={0.8} />
      ))}
      <ellipse cx={112} cy={100} rx={28} ry={22} {...ksztalt("cialo", KZ.pajak, 0.55)} />
      {[
        [90, 95],
        [90, 105],
        [95, 91],
        [95, 109],
      ].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={2} fill="#1e1c28" />
      ))}
    </g>
  );
}

function Rak(p: RysProps) {
  const { ksztalt, kreska } = narzedzia(p);
  const nogi: [number, number][][] = [
    [[112, 80], [106, 58], [98, 44]],
    [[124, 78], [124, 54], [120, 38]],
    [[136, 78], [142, 54], [142, 38]],
    [[148, 80], [162, 58], [168, 44]],
  ];
  /** 1. para odnóży: ramię i szczypce (górna połowa; dolna – lustro) */
  const szczypce = "M96,86 L84,70 L66,56 Q48,40 22,36 Q12,36 16,42 Q30,46 40,52 Q26,52 16,54 Q12,60 20,62 Q46,66 64,66 L80,76 L90,90 Z";
  return (
    <g>
      {/* czułki: para długich i para krótkich */}
      <path d="M70,96 Q24,90 2,70" {...kreska("czulki", 2)} />
      <path d="M70,104 Q24,110 2,130" {...kreska("czulki", 2)} />
      <path d="M70,98 L48,94 L36,88" {...kreska("czulki", 2)} />
      <path d="M70,102 L48,106 L36,112" {...kreska("czulki", 2)} />
      {nogi.flatMap((n, i) => [
        <path key={`g${i}`} d={linia(n)} {...kreska("nogi", 2.4)} />,
        <path key={`d${i}`} d={linia(lustro(n))} {...kreska("nogi", 2.4)} />,
      ])}
      <path d={szczypce} {...ksztalt("nogi", KZ.rak, 0.8)} />
      <path d={szczypce} transform="translate(0 200) scale(1 -1)" {...ksztalt("nogi", KZ.rak, 0.8)} />
      {/* odwłok z członów i wachlarz ogonowy */}
      {[0, 1, 2, 3, 4].map((i) => {
        const h = 40 - i * 3;
        return <rect key={i} x={164 + i * 17} y={100 - h / 2} width={17} height={h} rx={5} {...ksztalt("cialo", KZ.rak, 0.62)} />;
      })}
      <path d="M249,100 L276,80 L282,100 L276,120 Z" {...ksztalt("cialo", KZ.rak, 0.55)} />
      {/* głowotułów w pancerzu */}
      <path d="M68,100 Q78,90 92,84 Q120,74 156,78 Q170,84 170,100 Q170,116 156,122 Q120,126 92,116 Q78,110 68,100 Z" {...ksztalt("cialo", KZ.rak, 0.75)} />
      <circle cx={84} cy={93} r={2.4} fill="#1e1c28" />
      <circle cx={84} cy={107} r={2.4} fill="#1e1c28" />
    </g>
  );
}

/** Spirala muszli ślimaka (punkty od zewnątrz do środka). */
function spirala(cx: number, cy: number, r0: number, obroty: number) {
  const pts: [number, number][] = [];
  const n = 90;
  for (let i = 0; i <= n; i++) {
    const t = i / n;
    const a = -Math.PI / 2 + t * obroty * 2 * Math.PI;
    const r = r0 * (1 - t * 0.92);
    pts.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r * 0.92]);
  }
  return pts;
}

function Winniczek(p: RysProps) {
  const { ksztalt, kreska, on } = narzedzia(p);
  const sp = spirala(168, 92, 60, 2.6);
  const glowa = on("glowa") || on("czulki");
  return (
    <g>
      {/* noga i ciało – gładkie, bez pierścieni */}
      <path d="M28,166 Q30,140 56,132 Q80,126 110,134 L232,142 Q262,150 270,170 Q150,176 28,166 Z" {...ksztalt(on("noga") ? "noga" : "cialo", KZ.slimak, 0.65)} />
      {/* głowa z czułkami: dłuższe z oczami, krótsze niżej */}
      <g>
        <path d="M54,134 Q46,108 36,84" {...kreska(glowa ? "glowa" : null, 4, KZ.slimak)} />
        <path d="M64,132 Q62,110 58,92" {...kreska(glowa ? "glowa" : null, 4, KZ.slimak)} />
        <circle cx={36} cy={82} r={4.4} fill={glowa ? HL : "#2a2733"} />
        <circle cx={58} cy={90} r={4.4} fill={glowa ? HL : "#2a2733"} />
        <path d="M36,150 L20,146" {...kreska(glowa ? "glowa" : null, 4, KZ.slimak)} />
        <path d="M40,156 L24,158" {...kreska(glowa ? "glowa" : null, 4, KZ.slimak)} />
      </g>
      {/* jednoczęściowa, skręcona muszla */}
      <ellipse cx={168} cy={92} rx={62} ry={58} {...ksztalt("muszla", KZ.muszla, 0.72)} />
      <path d={linia(sp)} {...kreska("muszla", 2.2, "rgba(60,45,25,0.7)")} />
    </g>
  );
}

function Szczezuja(p: RysProps) {
  const { ksztalt, kreska } = narzedzia(p);
  return (
    <g>
      {/* noga jak klin */}
      <path d="M78,132 Q44,160 56,182 Q86,186 112,150 Z" {...ksztalt("noga", "#d8c3a8", 0.6)} />
      {/* syfony */}
      <rect x={252} y={76} width={26} height={14} rx={7} {...ksztalt(null, "#d8c3a8", 0.5)} />
      <rect x={252} y={96} width={22} height={13} rx={6.5} {...ksztalt(null, "#d8c3a8", 0.5)} />
      {/* dwuczęściowa muszla – widać jedną połówkę i zawias u góry */}
      <path d="M40,100 Q44,52 110,44 Q190,38 250,74 Q268,94 252,118 Q210,150 130,150 Q56,148 40,100 Z" {...ksztalt("muszla", KZ.malz, 0.8)} />
      {[0.72, 0.5, 0.3].map((s, i) => (
        <path
          key={i}
          d={`M${108 - 64 * s},${72 + 30 * s} Q${108 - 50 * s},${60 - 4 * s} 108,${50 + 4 * (1 - s)} Q${108 + 120 * s},${48 + 6 * s} ${108 + 140 * s},${72 + 22 * s}`}
          {...kreska("muszla", 1.6, "rgba(30,28,20,0.55)")}
        />
      ))}
      <path d="M96,46 Q150,36 214,52" {...kreska("muszla", 3, "rgba(30,28,20,0.6)")} />
    </g>
  );
}

/* ───────────── kręgowce ───────────── */

function Okon(p: RysProps) {
  const { ksztalt, kreska, kregoslup, on } = narzedzia(p);
  const ciało = "M30,100 Q60,58 140,56 Q215,58 245,96 Q215,138 140,142 Q60,140 30,100 Z";
  const skora = on("pokrycie");
  return (
    <g>
      {/* płetwy */}
      <path d="M240,98 L286,62 L276,100 L286,138 Z" {...ksztalt("konczyny", KZ.ryba, 0.5)} />
      <path d="M94,60 L104,28 L116,24 L128,26 L140,30 L150,58 Z" {...ksztalt("konczyny", KZ.ryba, 0.45)} />
      <path d="M162,58 L176,38 L206,42 L216,66 Z" {...ksztalt("konczyny", KZ.ryba, 0.45)} />
      <path d="M104,136 L92,166 L124,142 Z" {...ksztalt("konczyny", "#c58a5e", 0.6)} />
      <path d="M176,136 L182,164 L208,132 Z" {...ksztalt("konczyny", "#c58a5e", 0.6)} />
      {/* ciało z łuskami */}
      <path d={ciało} {...ksztalt("pokrycie", KZ.ryba, 0.72)} />
      {[118, 146, 174, 202].map((x) => (
        <path key={x} d={`M${x},60 Q${x - 6},100 ${x + 2},138`} fill="none" stroke="#3d4a33" strokeWidth={8} opacity={0.4} />
      ))}
      {Array.from({ length: 4 }, (_, r) =>
        Array.from({ length: 9 }, (_, c) => {
          const x = 92 + c * 16 + (r % 2) * 8;
          const y = 76 + r * 15;
          return <path key={`${r}-${c}`} d={`M${x - 6},${y} Q${x},${y + 8} ${x + 6},${y}`} {...kreska("pokrycie", skora ? 1.1 : 1, "rgba(30,40,25,0.5)")} />;
        }),
      )}
      {/* płetwa piersiowa, pokrywa skrzelowa, oko */}
      <ellipse cx={96} cy={110} rx={20} ry={8} transform="rotate(20 96 110)" {...ksztalt("konczyny", KZ.ryba, 0.6)} />
      <path d="M76,70 Q90,100 78,130" {...kreska(null, 2, "rgba(30,40,25,0.6)")} />
      <circle cx={56} cy={90} r={7} fill="#e9e4d4" />
      <circle cx={55} cy={90} r={3.5} fill="#1e1c28" />
      {kregoslup("M72,98 Q150,92 238,98")}
    </g>
  );
}

function Zaba(p: RysProps) {
  const { ksztalt, kreska, kregoslup } = narzedzia(p);
  return (
    <g>
      {/* tylna kończyna: udo, goleń, długa stopa z błoną pławną */}
      <path d="M204,120 Q252,108 252,142 Q250,168 196,166 Z" {...ksztalt("konczyny", KZ.zaba, 0.7)} />
      <path d="M200,166 L146,178 L132,186 L150,190 L136,196 L158,194 L210,176 Z" {...ksztalt("konczyny", KZ.zaba, 0.65)} />
      {/* ciało – naga, gładka skóra */}
      <path d="M44,128 Q48,90 90,76 Q150,60 214,98 Q236,122 214,148 Q170,166 110,160 Q58,156 44,128 Z" {...ksztalt("pokrycie", KZ.zaba, 0.78)} />
      {[
        [150, 98, 7],
        [178, 112, 6],
        [128, 120, 5],
        [196, 132, 5],
      ].map(([x, y, r], i) => (
        <circle key={i} cx={x} cy={y} r={r} fill="#3e5236" opacity={0.6} />
      ))}
      {/* przednia kończyna bez pazurów */}
      <path d="M100,150 L96,184 M96,184 L82,190 M96,184 L94,194 M96,184 L108,192" {...kreska("konczyny", 4.5, KZ.zaba)} />
      {/* oko, pysk, błona bębenkowa */}
      <circle cx={84} cy={80} r={11} fill="#c8b27a" />
      <circle cx={84} cy={80} r={5} fill="#1e1c28" />
      <path d="M46,122 Q70,126 96,116" {...kreska(null, 2, "rgba(30,40,25,0.7)")} />
      <circle cx={110} cy={96} r={8} fill="none" stroke="rgba(30,40,25,0.5)" strokeWidth={2 * p.k} />
      {kregoslup("M92,92 Q150,84 206,112")}
    </g>
  );
}

function Jaszczurka(p: RysProps) {
  const { ksztalt, kreska, kregoslup, on } = narzedzia(p);
  const ciało = "M14,100 Q18,90 40,88 Q60,86 74,90 Q120,84 170,92 Q230,100 292,140 Q236,112 172,110 Q122,116 74,110 Q60,114 40,112 Q18,110 14,100 Z";
  const noga = (x: number, s: 1 | -1, tyl: boolean): ReactElement => {
    const y0 = 100 - s * 12;
    const kx = x + (tyl ? 16 : -6);
    const ky = 100 - s * 40;
    const sx = kx + (tyl ? 4 : -10);
    const sy = 100 - s * 52;
    return (
      <g key={`${x}${s}`}>
        <path d={`M${x},${y0} L${kx},${ky} L${sx},${sy}`} {...kreska("konczyny", 5, KZ.jaszczurka)} />
        {/* palce z pazurami */}
        {[-12, -4, 4, 12].map((d, i) => (
          <path key={i} d={`M${sx},${sy} l${d * 0.8},${-s * 12} l${d * 0.2},${-s * 4}`} {...kreska("konczyny", 1.8)} />
        ))}
      </g>
    );
  };
  return (
    <g>
      {noga(72, 1, false)}
      {noga(72, -1, false)}
      {noga(160, 1, true)}
      {noga(160, -1, true)}
      <path d={ciało} {...ksztalt("pokrycie", KZ.jaszczurka, 0.78)} />
      {/* rogowe łuski – drobna kratka */}
      {Array.from({ length: 3 }, (_, r) =>
        Array.from({ length: 12 }, (_, c) => {
          const x = 70 + c * 10 + (r % 2) * 5;
          const y = 92 + r * 7;
          return <path key={`${r}-${c}`} d={`M${x},${y} l4,3 l-4,3 l-4,-3 Z`} fill="none" stroke={on("pokrycie") ? HL : "rgba(40,45,25,0.55)"} strokeWidth={0.9 * p.k} />;
        }),
      )}
      <circle cx={30} cy={96} r={2.6} fill="#1e1c28" />
      <circle cx={30} cy={104} r={2.6} fill="#1e1c28" />
      {kregoslup("M44,100 Q120,98 172,101 Q230,108 284,136")}
    </g>
  );
}

function Wrobel(p: RysProps) {
  const { ksztalt, kreska, kregoslup, on } = narzedzia(p);
  const pi = on("pokrycie");
  return (
    <g>
      {/* nogi z pazurami */}
      <path d="M142,142 L138,176 M138,176 L124,182 M138,176 L140,186 M138,176 L150,182" {...kreska("konczyny", 3)} />
      <path d="M164,142 L166,176 M166,176 L152,182 M166,176 L168,186 M166,176 L178,182" {...kreska("konczyny", 3)} />
      {/* ogon ze sterówek */}
      <path d="M204,108 L276,136 L270,150 L204,130 Z" {...ksztalt(pi ? "pokrycie" : "konczyny", KZ.ptak, 0.7)} />
      {/* ciało i głowa w piórach */}
      <ellipse cx={150} cy={108} rx={62} ry={42} transform="rotate(-10 150 108)" {...ksztalt("pokrycie", KZ.ptakJasny, 0.62)} />
      <circle cx={92} cy={70} r={28} {...ksztalt("pokrycie", KZ.ptak, 0.72)} />
      {/* skrzydło (przednia kończyna) z lotkami */}
      <path d="M118,92 Q170,76 222,110 Q190,124 132,118 Q110,108 118,92 Z" {...ksztalt(on("konczyny") ? "konczyny" : "pokrycie", KZ.ptak, 0.85)} />
      {[0, 1, 2, 3].map((i) => (
        <path key={i} d={`M${150 + i * 16},${94 + i * 3} Q${162 + i * 16},${108 + i * 2} ${160 + i * 16},${120 - i}`} {...kreska(pi ? "pokrycie" : null, 1.5, "rgba(50,35,20,0.6)")} />
      ))}
      {/* dziób, oko */}
      <path d="M66,62 L42,72 L66,80 Z" fill="#d9c79a" stroke={LINIA} strokeWidth={1.6 * p.k} />
      <circle cx={86} cy={64} r={4} fill="#1e1c28" />
      {kregoslup("M104,82 Q140,112 206,118")}
    </g>
  );
}

/** Wielokąt nogi: od (x0,y0) do (x1,y1), szerokość u góry w0, na dole w1, z łapą. */
function noga(x0: number, y0: number, xk: number, yk: number, x1: number, y1: number, w0: number, w1: number) {
  return `M${x0 - w0 / 2},${y0} L${xk - w1 / 2 - 1},${yk} L${x1 - w1 / 2},${y1 - 4} Q${x1 - w1 / 2 - 6},${y1 + 2} ${x1 - w1},${y1 + 2} L${x1 + w1 / 2},${y1 + 2} L${x1 + w1 / 2},${y1 - 4} L${xk + w1 / 2 + 1},${yk} L${x0 + w0 / 2},${y0} Z`;
}

function Wilk(p: RysProps) {
  const { ksztalt, kreska, kregoslup, on, konczyna } = narzedzia(p);
  return (
    <g>
      {/* nogi dalsze (ciemniej) i bliższe */}
      {konczyna(noga(118, 112, 120, 150, 116, 184, 16, 9), "konczyny", "#6d6a74", 0.85)}
      {konczyna(noga(222, 108, 236, 146, 228, 184, 18, 9), "konczyny", "#6d6a74", 0.85)}
      {/* ogon */}
      <path d="M238,84 Q276,96 282,150 Q266,124 236,104 Z" {...ksztalt("pokrycie", KZ.wilk, 0.7)} />
      {/* tułów */}
      <path d="M78,90 Q92,62 150,64 Q220,62 244,86 Q250,112 226,122 Q160,130 96,124 Q74,116 78,90 Z" {...ksztalt("pokrycie", KZ.wilk, 0.78)} />
      {konczyna(noga(98, 112, 94, 150, 90, 184, 18, 10), "konczyny", KZ.wilk, 0.95)}
      {konczyna(noga(204, 110, 216, 146, 206, 184, 20, 10), "konczyny", KZ.wilk, 0.95)}
      {/* głowa z pyskiem i małżowiną uszną */}
      <path d="M100,84 Q88,54 64,58 L52,50 L56,64 Q34,68 18,84 Q30,96 62,94 Q90,100 100,84 Z" {...ksztalt("pokrycie", KZ.wilk, 0.85)} />
      <path d="M62,58 L70,34 L80,58 Z" {...ksztalt("pokrycie", KZ.wilk, 0.9)} />
      {/* sierść – kreski na grzbiecie */}
      {Array.from({ length: 9 }, (_, i) => {
        const x = 110 + i * 14;
        return <path key={i} d={`M${x},${66 - (i % 2) * 2} l6,-7`} {...kreska("pokrycie", 1.8, "rgba(30,28,36,0.6)")} />;
      })}
      {/* oko z boku głowy */}
      <circle cx={60} cy={70} r={on("oczy") ? 5 : 3.4} fill={on("oczy") ? HL : "#1e1c28"} />
      <circle cx={20} cy={84} r={3} fill="#1e1c28" />
      {kregoslup("M92,78 Q160,70 236,90")}
    </g>
  );
}

function Szympans(p: RysProps) {
  const { ksztalt, kreska, on, konczyna } = narzedzia(p);
  const post = on("postawa");
  const ciemny = "#57493f";
  const kregC = on("szkielet") || post;
  return (
    <g>
      {/* kończyny dalsze */}
      {konczyna("M120,82 L132,84 L130,134 L128,178 L116,178 L118,134 Z", post ? "postawa" : "konczyny", ciemny, 0.9)}
      {konczyna(noga(212, 104, 236, 146, 222, 184, 22, 12), post ? "postawa" : "konczyny", ciemny, 0.9)}
      {/* tułów pochylony: barki wysoko, biodra niżej */}
      <path d="M94,64 Q118,38 172,50 Q218,60 226,98 Q226,120 204,124 Q160,126 122,106 Q96,92 94,64 Z" {...ksztalt("pokrycie", KZ.szympans, 0.85)} />
      {Array.from({ length: 7 }, (_, i) => (
        <path key={i} d={`M${122 + i * 14},${52 + i * 3} l6,-6`} {...kreska("pokrycie", 1.6, "rgba(230,220,210,0.4)")} />
      ))}
      {/* długa ręka – podpiera się kostkami dłoni; krótsza, zgięta noga */}
      {konczyna("M98,74 L116,78 L112,130 L110,174 L96,174 L96,130 Z", post ? "postawa" : "konczyny", KZ.szympans, 0.95)}
      <path d="M92,172 Q88,190 104,190 Q116,190 114,172 Z" {...ksztalt(post ? "postawa" : "oczy", KZ.szympans, 0.95)} />
      {konczyna(noga(196, 106, 218, 146, 204, 184, 24, 13), post ? "postawa" : "konczyny", KZ.szympans, 0.95)}
      {/* głowa: oczy skierowane do przodu */}
      <circle cx={88} cy={60} r={22} {...ksztalt("pokrycie", KZ.szympans, 0.9)} />
      <ellipse cx={70} cy={70} rx={13} ry={10} fill="#a8907c" opacity={0.9} />
      <path d="M68,52 Q80,46 92,52" fill="none" stroke="#3a302a" strokeWidth={4 * p.k} strokeLinecap="round" />
      <circle cx={76} cy={57} r={on("oczy") ? 4.8 : 3.2} fill={on("oczy") ? HL : "#1e1c28"} />
      {/* kręgosłup łukowaty (litera C) */}
      {kregC && <path d="M104,58 Q170,36 218,98" fill="none" stroke={HL} strokeWidth={4 * p.k} strokeDasharray={`${7 * p.k} ${5 * p.k}`} strokeLinecap="round" />}
    </g>
  );
}

function Czlowiek(p: RysProps) {
  const { ksztalt, kreska, on, konczyna } = narzedzia(p);
  const post = on("postawa");
  const kolor = KZ.czlowiek;
  return (
    <g>
      {/* nogi proste (w widoku z boku jedna za drugą) */}
      {konczyna("M146,106 L166,106 L166,148 L163,184 L151,184 L149,148 Z", post ? "postawa" : "konczyny", "#7f7b94", 0.95)}
      {/* stopa wysklepiona: pięta i przód stopy, pod spodem łuk */}
      <path d="M146,182 L168,182 Q182,186 186,194 L164,194 Q156,186 148,194 L140,194 Q138,186 146,182 Z" {...ksztalt(post ? "postawa" : null, kolor, 0.9)} />
      {/* tułów pionowo */}
      <path d="M142,44 Q156,38 168,44 Q174,62 168,80 Q164,94 168,108 L144,110 Q140,94 142,80 Q136,62 142,44 Z" {...ksztalt("pokrycie", kolor, 0.7)} />
      {/* ręka zwisa swobodnie – dłoń wolna */}
      {konczyna("M146,48 L158,48 L156,84 L154,114 L144,114 L146,84 Z", "konczyny", "#b3afc6", 0.9)}
      <ellipse cx={149} cy={121} rx={5.5} ry={8} {...ksztalt("oczy", "#b3afc6", 0.95)} />
      {/* głowa, oko z przodu, włosy */}
      <rect x={150} y={36} width={10} height={10} fill={kolor} fillOpacity={0.7} />
      <circle cx={154} cy={24} r={16} {...ksztalt(null, kolor, 0.75)} />
      <path d="M140,20 Q144,6 158,7 Q172,9 170,24" {...kreska("pokrycie", 5, "#6d6880")} />
      <circle cx={143} cy={23} r={on("oczy") ? 3.8 : 2.6} fill={on("oczy") ? HL : "#1e1c28"} />
      {/* kręgosłup esowaty (litera S) */}
      {(on("szkielet") || post) && (
        <path d="M162,44 Q170,58 164,74 Q156,92 164,108" fill="none" stroke={HL} strokeWidth={4 * p.k} strokeDasharray={`${6 * p.k} ${4 * p.k}`} strokeLinecap="round" />
      )}
    </g>
  );
}

export const RYSUNKI: Record<OkazId, (p: RysProps) => ReactElement> = {
  dzdzownica: Dzdzownica,
  pszczola: Pszczola,
  pajak: Pajak,
  rak: Rak,
  winniczek: Winniczek,
  szczezuja: Szczezuja,
  okon: Okon,
  zaba: Zaba,
  jaszczurka: Jaszczurka,
  wrobel: Wrobel,
  wilk: Wilk,
  szympans: Szympans,
  czlowiek: Czlowiek,
};

/** Czego okaz NIE ma – podpis pod dużym rysunkiem, gdy klucz pyta o tę cechę. */
export const BRAK: Partial<Record<OkazId, Partial<Record<Cecha, string>>>> = {
  dzdzownica: { szkielet: "brak kręgosłupa", nogi: "brak odnóży", muszla: "brak muszli" },
  pszczola: { szkielet: "brak kręgosłupa – pancerz z zewnątrz" },
  pajak: { szkielet: "brak kręgosłupa – pancerz z zewnątrz", czulki: "brak czułków", skrzydla: "brak skrzydeł" },
  rak: { szkielet: "brak kręgosłupa – pancerz z zewnątrz", skrzydla: "brak skrzydeł" },
  winniczek: { szkielet: "brak kręgosłupa", nogi: "noga bez stawów – to nie odnóża", cialo: "ciało gładkie, bez pierścieni" },
  szczezuja: { szkielet: "brak kręgosłupa", nogi: "noga jak klin, bez stawów", cialo: "ciało miękkie, bez pierścieni", glowa: "brak głowy" },
  wilk: { oczy: "oczy po bokach głowy, pazury" },
};
