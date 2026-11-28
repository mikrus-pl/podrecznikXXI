/**
 * Pola figur złożonych – dzielenie i dopełnianie (SVG, na kratce).
 *
 * Dwie figury z lekcji „Pola figur złożonych” (`figura`):
 * - „domek” – przednia ściana domku na narzędzia: prostokąt 6 m × 3 m z trójkątnym szczytem (cała wysokość 5 m)
 *   i drzwiami 1 m × 2 m. Trzy metody (`metoda`): „poziomo” (prostokąt + trójkąt), „pionowo” (dwa trapezy
 *   prostokątne), „dopelnienie” (ramka 6 × 5 minus dwa narożne trójkąty). Każda daje 24 m², bez drzwi 22 m²,
 * - „ramka” – ukośny trójkąt Emilii o wierzchołkach (0, 0), (6, 1), (2, 4) w ramce 6 cm × 4 cm: ramka minus trzy
 *   narożne trójkąty prostokątne (3 + 6 + 4) = 11 cm²; `krok` (0–3) odsłania kolejne narożniki.
 * Suwak `rozsun` (0–100 %) rozsuwa kawałki, żeby było widać, z czego składa się figura. Kawałki, które dodajemy,
 * mają kolor akcentu; to, co odejmujemy (drzwi, narożniki ramki) – różowy. Rachunek jest pod rysunkiem.
 *
 * Elementy (id → YAML `parts`): kawalki, linia-podzialu, ramka, narozniki, drzwi, wymiary, trojkat, rachunek.
 * Stan / params: figura ("domek" | "ramka"), metoda ("poziomo" | "pionowo" | "dopelnienie"), drzwi (odejmij drzwi),
 * rozsun (0–100), krok (0–3, tylko „ramka”).
 */
import type { ReactNode } from "react";
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { FONT, P, useElementSize, viewWidth } from "./plansza";
import {
  K,
  Kratka,
  Napis,
  dopasuj,
  obwiednia,
  sciezka,
  useTween,
  type Pt,
} from "./laboratorium-pol-wspolne";

const H = 440;

interface Kawalek {
  pts: Pt[];
  /** kierunek rozsuwania (w kratkach przy rozsun = 100 %) */
  kier: Pt;
  minus?: boolean;
  drzwi?: boolean;
  etykieta: string;
  /** gdzie napisać etykietę (w kratkach, przed przesunięciem) */
  gdzie: Pt;
}

const przesun = (pts: Pt[], v: Pt, r: number): Pt[] =>
  pts.map(([x, y]) => [x + v[0] * r, y + v[1] * r]);
const fsFit = (s: string, W: number, max = 19) =>
  Math.max(15, Math.min(max, (W - 24) / (s.length * 0.5)));

export default function FiguryZlozone() {
  const scene = useScene();
  const figura =
    String(useSceneValue("figura", "domek")) === "ramka" ? "ramka" : "domek";
  const met = String(useSceneValue("metoda", "poziomo"));
  const metoda = met === "pionowo" || met === "dopelnienie" ? met : "poziomo";
  const drzwi = !!useSceneValue("drzwi", true);
  const krok = Math.max(
    0,
    Math.min(3, Math.round(Number(useSceneValue("krok", 3)) || 0)),
  );
  const r = useTween(
    Math.max(0, Math.min(1, Number(useSceneValue("rozsun", 0)) / 100)),
    scene.motion,
    1,
  );

  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const W = viewWidth(size, H, 400, 900);
  const narrow = W < 560;
  const fsL = narrow ? 18 : 17;

  let kawalki: Kawalek[] = [];
  let figuraPts: Pt[] = [];
  let ramka: Pt[] | null = null;
  let podzial: [Pt, Pt] | null = null;
  let gora = "";
  let linia1 = "";
  let linia2 = "";
  const J = figura === "domek" ? "m" : "cm";
  const J2 = `${J}²`;

  if (figura === "domek") {
    figuraPts = [
      [0, 0],
      [6, 0],
      [6, 3],
      [3, 5],
      [0, 3],
    ];
    if (metoda === "poziomo") {
      kawalki = [
        {
          pts: [
            [0, 0],
            [6, 0],
            [6, 3],
            [0, 3],
          ],
          kier: [0, -0.6],
          etykieta: "P₁ = 18",
          gdzie: [4.4, 1.5],
        },
        {
          pts: [
            [0, 3],
            [6, 3],
            [3, 5],
          ],
          kier: [0, 0.9],
          etykieta: "P₂ = 6",
          gdzie: [3, 3.6],
        },
      ];
      podzial = [
        [0, 3],
        [6, 3],
      ];
      gora = "dzielimy poziomo: prostokąt + trójkąt";
      linia1 = "P₁ = 6 · 3 = 18 m²,   P₂ = 6 · 2 : 2 = 6 m²";
      linia2 = drzwi ? "P = 18 + 6 − 2 = 22 m²" : "P = 18 + 6 = 24 m²";
    } else if (metoda === "pionowo") {
      kawalki = [
        {
          pts: [
            [0, 0],
            [3, 0],
            [3, 5],
            [0, 3],
          ],
          kier: [-0.9, 0],
          etykieta: "P₁ = 12",
          gdzie: [1.5, 3.1],
        },
        {
          pts: [
            [3, 0],
            [6, 0],
            [6, 3],
            [3, 5],
          ],
          kier: [0.9, 0],
          etykieta: "P₂ = 12",
          gdzie: [4.5, 2.2],
        },
      ];
      podzial = [
        [3, 0],
        [3, 5],
      ];
      gora = "dzielimy pionowo: dwa trapezy prostokątne";
      linia1 = "P₁ = P₂ = (5 + 3) · 3 : 2 = 12 m²";
      linia2 = drzwi ? "P = 12 + 12 − 2 = 22 m²" : "P = 12 + 12 = 24 m²";
    } else {
      ramka = [
        [0, 0],
        [6, 0],
        [6, 5],
        [0, 5],
      ];
      kawalki = [
        {
          pts: [
            [0, 3],
            [3, 5],
            [0, 5],
          ],
          kier: [-0.7, 0.7],
          minus: true,
          etykieta: "−3",
          gdzie: [0.85, 4.35],
        },
        {
          pts: [
            [6, 3],
            [6, 5],
            [3, 5],
          ],
          kier: [0.7, 0.7],
          minus: true,
          etykieta: "−3",
          gdzie: [5.15, 4.35],
        },
      ];
      gora = "dopełnienie: prostokąt 6 × 5 minus narożniki";
      linia1 = "ramka 6 · 5 = 30 m²,  narożniki 2 · 3 = 6 m²";
      linia2 = drzwi ? "P = 30 − 6 − 2 = 22 m²" : "P = 30 − 6 = 24 m²";
    }
    if (drzwi)
      kawalki.push({
        pts: [
          [1, 0],
          [2, 0],
          [2, 2],
          [1, 2],
        ],
        // drzwi jadą razem z kawałkiem, w którym leżą
        kier:
          metoda === "poziomo"
            ? [0, -0.6]
            : metoda === "pionowo"
              ? [-0.9, 0]
              : [0, 0],
        minus: true,
        drzwi: true,
        etykieta: "−2",
        gdzie: [1.5, 1],
      });
  } else {
    figuraPts = [
      [0, 0],
      [6, 1],
      [2, 4],
    ];
    ramka = [
      [0, 0],
      [6, 0],
      [6, 4],
      [0, 4],
    ];
    const narozne: Kawalek[] = [
      {
        pts: [
          [0, 0],
          [6, 0],
          [6, 1],
        ],
        kier: [0.3, -0.8],
        minus: true,
        etykieta: "6 · 1 : 2 = 3",
        gdzie: [4.4, 0.32],
      },
      {
        pts: [
          [6, 1],
          [6, 4],
          [2, 4],
        ],
        kier: [0.7, 0.7],
        minus: true,
        etykieta: "4 · 3 : 2 = 6",
        gdzie: [4.85, 3.05],
      },
      {
        pts: [
          [2, 4],
          [0, 4],
          [0, 0],
        ],
        kier: [-0.8, 0.3],
        minus: true,
        etykieta: "2 · 4 : 2 = 4",
        gdzie: [0.72, 2.75],
      },
    ];
    kawalki = narozne
      .slice(0, krok)
      .map((k, i) => ({ ...k, etykieta: `${[3, 6, 4][i]}` }));
    const pola = [3, 6, 4].slice(0, krok);
    const suma = pola.reduce((s, v) => s + v, 0);
    gora =
      krok === 0
        ? "ukośny trójkąt w ramce 6 × 4"
        : krok < 3
          ? `narożnik ${krok}: ${narozne[krok - 1]!.etykieta} cm²`
          : "ramka minus trzy narożniki";
    linia1 =
      krok === 0
        ? "ramka: 6 · 4 = 24 cm²"
        : `ramka 24 cm²,  narożniki ${pola.join(" + ")} = ${suma} cm²`;
    linia2 = krok === 3 ? "P = 24 − 13 = 11 cm²" : "P = 24 − … ?";
  }

  /* kadr: figura i wszystkie kawałki po rozsunięciu */
  const all: Pt[] = [...figuraPts, ...(ramka ?? [])];
  kawalki.forEach((k) => all.push(...k.pts, ...przesun(k.pts, k.kier, 1)));
  // wymiary domku po bokach (miejsce na podpisy)
  const box = obwiednia(all);
  const u = dopasuj(box, { l: 58, r: W - 58, t: 66, b: H - 128 }, 58);
  const { S, X, Y } = u;
  const odc = (
    p: Pt,
    q: Pt,
    color: string,
    w = 3,
    dash?: string,
  ): ReactNode => (
    <line
      x1={X(p[0])}
      y1={Y(p[1])}
      x2={X(q[0])}
      y2={Y(q[1])}
      stroke={color}
      strokeWidth={w}
      strokeDasharray={dash}
      strokeLinecap="round"
      pointerEvents="none"
    />
  );

  const plus = kawalki.filter((k) => !k.minus);
  const drzwiK = kawalki.find((k) => k.drzwi);
  const rogi = kawalki.filter((k) => k.minus && !k.drzwi);
  const srodek = (pts: Pt[]): Pt => [
    pts.reduce((s, p) => s + p[0], 0) / pts.length,
    pts.reduce((s, p) => s + p[1], 0) / pts.length,
  ];

  const fs1 = fsFit(linia1, W, 17);
  const fs2 = fsFit(linia2, W, 21);
  const fsG = fsFit(gora, W, 19);

  return (
    <SvgStage
      ref={svgRef}
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label={`${gora}. ${linia1}. ${linia2}`}
    >
      <Kratka W={W} H={H} u={u} />
      <text
        x={W / 2}
        y={32}
        textAnchor="middle"
        fontSize={fsG}
        fontWeight={600}
        fill={P.text}
        fontFamily={FONT}
        pointerEvents="none"
      >
        {gora}
      </text>

      {/* zarys całej figury (zostaje na miejscu, gdy kawałki się rozsuwają) */}
      <path
        d={sciezka(figuraPts, S)}
        fill="none"
        stroke={P.faint}
        strokeWidth={2}
        strokeDasharray="5 6"
        pointerEvents="none"
      />

      {ramka && (
        <SvgPart
          id="ramka"
          anchor={[X(ramka[2]![0]) + 22, Y(ramka[2]![1]) - 10]}
        >
          {figura === "domek" && (
            <path
              d={sciezka(figuraPts, S)}
              fill={K.ruch}
              fillOpacity={0.2}
              stroke="none"
            />
          )}
          <path
            d={sciezka(ramka, S)}
            fill="none"
            stroke={K.ruch}
            strokeWidth={2.5}
            strokeDasharray="8 6"
            strokeLinejoin="round"
          />
        </SvgPart>
      )}

      {plus.length > 0 && (
        <SvgPart
          id="kawalki"
          anchor={
            S(przesun([plus[0]!.gdzie], plus[0]!.kier, r)[0]!).map(
              (v, i) => v + (i ? -30 : 0),
            ) as [number, number]
          }
        >
          {plus.map((k, i) => {
            const pts = przesun(k.pts, k.kier, r);
            const g = przesun([k.gdzie], k.kier, r)[0]!;
            return (
              <g key={i}>
                <path
                  d={sciezka(pts, S)}
                  fill={K.ruch}
                  fillOpacity={i % 2 ? 0.1 : 0.24}
                  stroke={K.ruch}
                  strokeWidth={2.5}
                  strokeLinejoin="round"
                />
                <Napis
                  x={X(g[0])}
                  y={Y(g[1])}
                  fill={P.text}
                  size={fsL}
                  weight={700}
                >
                  {k.etykieta}
                </Napis>
              </g>
            );
          })}
        </SvgPart>
      )}
      {podzial && r < 0.05 && (
        <SvgPart
          id="linia-podzialu"
          anchor={[X(podzial[1][0]) + 22, Y(podzial[1][1]) - 6]}
        >
          {odc(podzial[0], podzial[1], K.ruch, 3, "9 6")}
        </SvgPart>
      )}

      {figura === "ramka" && (
        <SvgPart id="trojkat" anchor={S([2.6, 1.9])}>
          <path
            d={sciezka(figuraPts, S)}
            fill="rgba(242,241,248,0.12)"
            stroke={P.text}
            strokeWidth={3}
            strokeLinejoin="round"
          />
          {krok === 3 && (
            <Napis
              x={X(2.7)}
              y={Y(1.75)}
              fill={P.accent}
              size={fsL + 2}
              weight={700}
            >
              11
            </Napis>
          )}
        </SvgPart>
      )}

      {rogi.length > 0 && (
        <SvgPart
          id="narozniki"
          anchor={(() => {
            const k = rogi[0]!;
            const g = przesun([srodek(k.pts)], k.kier, r)[0]!;
            return [X(g[0]) + (g[0] < 3 ? -24 : 24), Y(g[1]) - 24] as [
              number,
              number,
            ];
          })()}
        >
          {rogi.map((k, i) => {
            const pts = przesun(k.pts, k.kier, r);
            const g = przesun([k.gdzie], k.kier, r)[0]!;
            return (
              <g key={i}>
                <path
                  d={sciezka(pts, S)}
                  fill={K.minus}
                  fillOpacity={0.26}
                  stroke={K.minus}
                  strokeWidth={2.5}
                  strokeLinejoin="round"
                />
                <Napis
                  x={X(g[0])}
                  y={Y(g[1])}
                  fill={P.text}
                  size={fsL}
                  weight={700}
                >
                  {k.etykieta}
                </Napis>
              </g>
            );
          })}
        </SvgPart>
      )}
      {drzwiK && (
        <SvgPart
          id="drzwi"
          anchor={[
            X(2 + drzwiK.kier[0] * r) + 22,
            Y(2 + drzwiK.kier[1] * r) - 6,
          ]}
        >
          <path
            d={sciezka(przesun(drzwiK.pts, drzwiK.kier, r), S)}
            fill={K.minus}
            fillOpacity={0.3}
            stroke={K.minus}
            strokeWidth={2.5}
            strokeLinejoin="round"
          />
          <Napis
            x={X(drzwiK.gdzie[0] + drzwiK.kier[0] * r)}
            y={Y(drzwiK.gdzie[1] + drzwiK.kier[1] * r)}
            fill={P.text}
            size={fsL}
            weight={700}
          >
            −2
          </Napis>
        </SvgPart>
      )}

      {/* wymiary */}
      <SvgPart
        id="wymiary"
        anchor={
          figura === "domek"
            ? [X(6) + 40, Y(1.5) + 30]
            : [X(6) + 36, Y(0.5) + 30]
        }
      >
        {figura === "domek" ? (
          <g
            style={{
              opacity: Math.max(0, 1 - 4 * r),
              transition: "opacity .2s",
            }}
          >
            {odc([0, -0.45], [6, -0.45], P.muted, 1.5)}
            <Napis x={X(3)} y={Y(-0.45) + 16} fill={P.muted} size={fsL}>
              6 m
            </Napis>
            {odc([-0.45, 0], [-0.45, 5], P.muted, 1.5)}
            <Napis
              x={X(-0.45) - 8}
              y={Y(2.5)}
              anchor="end"
              fill={P.muted}
              size={fsL}
            >
              5 m
            </Napis>
            {odc([6.45, 0], [6.45, 3], P.muted, 1.5)}
            <Napis
              x={X(6.45) + 8}
              y={Y(1.5)}
              anchor="start"
              fill={P.muted}
              size={fsL}
            >
              3 m
            </Napis>
            {drzwi && (
              <Napis
                x={X(1.5)}
                y={Y(2) - 13}
                fill={P.muted}
                size={narrow ? 13 : 14}
              >
                1 × 2
              </Napis>
            )}
          </g>
        ) : (
          <g
            style={{
              opacity: Math.max(0, 1 - 4 * r),
              transition: "opacity .2s",
            }}
          >
            <Napis x={X(3)} y={Y(0) + 20} fill={P.muted} size={fsL}>
              6 cm
            </Napis>
            <Napis
              x={X(0) - 10}
              y={Y(2)}
              anchor="end"
              fill={P.muted}
              size={fsL}
            >
              4 cm
            </Napis>
          </g>
        )}
      </SvgPart>

      <SvgPart id="rachunek" anchor={[W - 30, H - 58]}>
        <rect
          x={10}
          y={H - 78}
          width={W - 20}
          height={68}
          rx={12}
          fill="rgba(10,9,26,0.78)"
          stroke={P.faint}
        />
        <text
          x={W / 2}
          y={H - 55}
          textAnchor="middle"
          fontSize={fs1}
          fill={P.muted}
          fontFamily={FONT}
          style={{ fontVariantNumeric: "tabular-nums" }}
        >
          {linia1}
        </text>
        <text
          x={W / 2}
          y={H - 25}
          textAnchor="middle"
          fontSize={fs2}
          fontWeight={700}
          fill={P.accent}
          fontFamily={FONT}
          style={{ fontVariantNumeric: "tabular-nums" }}
        >
          {linia2}
        </text>
      </SvgPart>
      {/* jednostka w etykietach kawałków */}
      <text
        x={W - 16}
        y={58}
        textAnchor="end"
        fontSize={13}
        fill={P.dim}
        fontFamily={FONT}
        pointerEvents="none"
      >
        pola w {J2}
      </text>
    </SvgStage>
  );
}
