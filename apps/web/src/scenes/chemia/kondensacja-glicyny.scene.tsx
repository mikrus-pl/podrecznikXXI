// zespół: c8
/**
 * Kondensacja dwóch cząsteczek glicyny (SVG, bez three.js) – chemia kl. VIII, lekcja „Aminokwasy i białka”.
 *
 * Dwie cząsteczki glicyny NH₂–CH₂–COOH we wzorze z kulek (płasko, jak wzór strukturalny z lekcji: H–N–C–C(=O)–O–H).
 * Etapy (`etap`, przejścia płynne):
 *   0 – dwie cząsteczki obok siebie: grupa karboksylowa pierwszej naprzeciw grupy aminowej drugiej,
 *   1 – zaznaczone fragmenty, które odejdą jako woda: –OH z grupy –COOH pierwszej i atom H z grupy –NH₂ drugiej,
 *   2 – te trzy atomy tworzą cząsteczkę H₂O, a atom C grupy –CO– łączy się z atomem N: wiązanie peptydowe –CO–NH–,
 *   3 – kolejne reszty aminokwasów dołączają się tak samo; długi łańcuch zwija się w określony kształt (białko).
 * Licznik atomów C, H, N, O jest liczony z listy atomów rysunku: przed reakcją i po niej (dipeptyd + woda).
 * Umowność: rysunek płaski, kąty 90°; łańcuch białka – koraliki = reszty aminokwasów (w białku są ich setki).
 *
 * Elementy (`parts`): "grupa-aminowa", "grupa-karboksylowa", "oh", "h-aminowy", "woda", "wiazanie-peptydowe",
 *   "lancuch", "licznik".
 * Stan (`controls` / `state` / `params`): etap (0–3).
 */
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { useTween } from "../matematyka/wspolne-2d";
import { Atom, C, FONT, clamp, lerp } from "./svg-wspolne";
import { FS, Rownanie, Tekst } from "./stracanie-osadow-wspolne";

const BIALKO = "#efb07c"; // jak łańcuch białka w `chemia/denaturacja-bialka`
const S = 46;
const Y = 196;
const X0 = 34;
const D2 = 3 * S + 10; // o tyle przesuwa się druga cząsteczka

type Grupa = "aminowa" | "ch2" | "karboksylowa" | "oh" | "h";
interface At {
  el: "C" | "H" | "N" | "O";
  x: number;
  y: number;
  m: 1 | 2;
  g: Grupa;
}

/** Atomy obu cząsteczek w położeniu wyjściowym (etap 0). */
function atomy(): At[] {
  const out: At[] = [];
  for (const m of [1, 2] as const) {
    const o = m === 1 ? X0 : X0 + 6 * S + 10;
    out.push(
      { el: "H", x: o, y: Y, m, g: m === 2 ? "h" : "aminowa" },
      { el: "N", x: o + S, y: Y, m, g: "aminowa" },
      { el: "H", x: o + S, y: Y + S, m, g: "aminowa" },
      { el: "C", x: o + 2 * S, y: Y, m, g: "ch2" },
      { el: "H", x: o + 2 * S, y: Y - S, m, g: "ch2" },
      { el: "H", x: o + 2 * S, y: Y + S, m, g: "ch2" },
      { el: "C", x: o + 3 * S, y: Y, m, g: "karboksylowa" },
      { el: "O", x: o + 3 * S, y: Y - S, m, g: "karboksylowa" },
      { el: "O", x: o + 4 * S, y: Y, m, g: m === 1 ? "oh" : "karboksylowa" },
      { el: "H", x: o + 5 * S, y: Y, m, g: m === 1 ? "oh" : "karboksylowa" },
    );
  }
  return out;
}
const AT = atomy();
/** wiązania: pary numerów atomów + krotność (w każdej cząsteczce tak samo, przesunięcie o 10) */
const WIAZ: [number, number, 1 | 2][] = [0, 10].flatMap((o) => [
  [o + 0, o + 1, 1],
  [o + 1, o + 2, 1],
  [o + 1, o + 3, 1],
  [o + 3, o + 4, 1],
  [o + 3, o + 5, 1],
  [o + 3, o + 6, 1],
  [o + 6, o + 7, 2],
  [o + 6, o + 8, 1],
  [o + 8, o + 9, 1],
] as [number, number, 1 | 2][]);
const ODCHODZI = new Set([8, 9, 10]); // O i H grupy –OH pierwszej, H grupy –NH₂ drugiej
const PRZES1 = 70; // po reakcji: cały dipeptyd przesunięty, żeby stał na środku
const WODA = { x: (X0 + 3 * S + X0 + 4 * S) / 2 + PRZES1, y: Y + 128 };
const CEL_WODY: Record<number, [number, number]> = {
  8: [WODA.x, WODA.y],
  9: [WODA.x - 30, WODA.y + 20],
  10: [WODA.x + 30, WODA.y + 20],
};

function polozenie(i: number, u: number): [number, number] {
  const a = AT[i]!;
  if (ODCHODZI.has(i)) {
    const [tx, ty] = CEL_WODY[i]!;
    return [lerp(a.x, tx, u), lerp(a.y, ty, u)];
  }
  const dx = a.m === 1 ? PRZES1 : PRZES1 - D2;
  return [a.x + dx * u, a.y];
}

const promien = (el: string) => (el === "H" ? 12 : el === "C" ? 19 : 18);

/** Łańcuch białka: koraliki w linii → zwinięty kształt (ścieżka ułożona ręcznie, zwarta). */
const N_KOR = 16;
const ZWOJ: [number, number][] = [
  [-120, 40], [-96, 6], [-60, -12], [-24, -4], [8, 18], [40, 4], [62, -28], [44, -62],
  [8, -70], [-26, -58], [-50, -84], [-22, -110], [16, -112], [52, -98], [86, -74], [104, -38],
];

export default function KondensacjaGlicyny() {
  const scene = useScene();
  const etap = clamp(Math.round(Number(useSceneValue("etap", 0))), 0, 3);
  const [e] = useTween([etap], 2.4, scene.motion > 0) as [number];
  const u = clamp(e - 1, 0, 1); // przejście do dipeptydu
  const zazn = clamp(e, 0, 1); // zaznaczenie –OH i H
  const widokCz = 1 - clamp((e - 2) * 2.2, 0, 1); // cząsteczki znikają w etapie 3
  const widokL = clamp((e - 2.3) / 0.4, 0, 1);
  const zwin = clamp((e - 2.55) / 0.45, 0, 1);

  const poz = AT.map((_, i) => polozenie(i, u));
  // licznik z listy atomów
  const licz = (f: (i: number) => boolean) => {
    const c = { C: 0, H: 0, N: 0, O: 0 };
    AT.forEach((a, i) => {
      if (f(i)) c[a.el]++;
    });
    return c;
  };
  const przed = licz(() => true);
  const dip = licz((i) => !ODCHODZI.has(i));
  const wod = licz((i) => ODCHODZI.has(i));
  const pokazPo = etap >= 2;

  const linia = (i: number, j: number, k: 1 | 2, key: string, kolor = "rgba(235,238,255,0.72)") => {
    const [xa, ya] = poz[i]!;
    const [xb, yb] = poz[j]!;
    const L = Math.hypot(xb - xa, yb - ya) || 1;
    const ux = (xb - xa) / L;
    const uy = (yb - ya) / L;
    const ra = promien(AT[i]!.el) * 0.8;
    const rb = promien(AT[j]!.el) * 0.8;
    const offs = k === 1 ? [0] : [-5, 5];
    return (
      <g key={key}>
        {offs.map((o, n) => (
          <line key={n} x1={xa + ux * ra - uy * o} y1={ya + uy * ra + ux * o} x2={xb - ux * rb - uy * o} y2={yb - uy * rb + ux * o} stroke={kolor} strokeWidth={4} strokeLinecap="round" />
        ))}
      </g>
    );
  };

  const atom = (i: number) => {
    const [x, y] = poz[i]!;
    return <Atom key={`a${i}`} x={x} y={y} el={AT[i]!.el} r={promien(AT[i]!.el)} wyroznij={ODCHODZI.has(i) && zazn > 0.5} />;
  };
  const wGrupie = (g: Grupa, m?: 1 | 2) => AT.map((a, i) => ((a.g === g && (m === undefined || a.m === m)) ? i : -1)).filter((i) => i >= 0);

  // wiązania: zrywane O–C (8–6) i H–N (10–11) znikają, nowe C–N (6–11) się pojawia
  const zwykle = WIAZ.filter(([a, b]) => !(a === 6 && b === 8) && !(a === 10 && b === 11) && !(ODCHODZI.has(a) && ODCHODZI.has(b)));
  const opisy = [
    "dwie cząsteczki glicyny",
    "–OH i H, które odejdą jako woda",
    "powstaje wiązanie peptydowe i woda",
    "dołączają się kolejne reszty",
  ];
  const pep = { x: poz[6]![0], y: Y };

  return (
    <SvgStage viewBox="0 0 600 600" role="img" aria-label={`Kondensacja glicyny, etap ${etap}: ${opisy[etap]}`}>
      <text x={14} y={34} fontSize={FS.txt} fill={C.text} fontFamily={FONT}>
        <tspan fontWeight={750} fill={C.accent}>{`Etap ${etap}: `}</tspan>
        {opisy[etap]}
      </text>

      {/* ── cząsteczki ── */}
      <g opacity={widokCz} pointerEvents={widokCz < 0.5 ? "none" : undefined}>
        {/* zwykłe wiązania (bez tych, które należą do odchodzącej wody) */}
        <g pointerEvents="none">{zwykle.map(([a, b, k]) => linia(a, b, k, `w${a}-${b}`))}</g>
        {/* wiązania, które się zrywają */}
        <g opacity={1 - clamp(u * 3, 0, 1)} pointerEvents="none">
          {linia(6, 8, 1, "z1")}
          {linia(10, 11, 1, "z2")}
        </g>

        {[1, 2].map((m) => (
          <SvgPart key={`am${m}`} id="grupa-aminowa" anchor={m === 1 ? [poz[1]![0], Y - 38] : undefined}>
            {wGrupie("aminowa", m as 1 | 2).map(atom)}
          </SvgPart>
        ))}
        <g>{[...wGrupie("ch2")].map(atom)}</g>
        {[1, 2].map((m) => (
          <SvgPart key={`ka${m}`} id="grupa-karboksylowa" anchor={m === 2 ? [poz[16]![0] + 20, Y - S - 30] : undefined}>
            {wGrupie("karboksylowa", m as 1 | 2).map(atom)}
          </SvgPart>
        ))}

        {/* wiązanie peptydowe – limonkowa ramka wokół –CO–NH– */}
        {u > 0.85 && (
          <SvgPart id="wiazanie-peptydowe" anchor={[pep.x + S / 2, Y - S - 44]}>
            <rect x={pep.x - 26} y={Y - S - 24} width={S + 52} height={2 * S + 40} rx={14} fill="rgba(200,242,87,0.06)" stroke={C.accent} strokeWidth={2.4} strokeDasharray="6 5" opacity={(u - 0.85) / 0.15} />
            {linia(6, 11, 1, "pep", C.accent)}
          </SvgPart>
        )}

        {/* odchodzące atomy: –OH i H */}
        <SvgPart id="oh" anchor={[poz[9]![0] + 4, Y - 32]}>
          {linia(8, 9, 1, "wo1")}
          {atom(8)}
          {atom(9)}
        </SvgPart>
        <SvgPart id="h-aminowy" anchor={[poz[10]![0] + 2, Y + 34]}>
          {u > 0.6 && linia(8, 10, 1, "wo2")}
          {atom(10)}
        </SvgPart>
        {u > 0.6 && (
          <SvgPart id="woda" anchor={[WODA.x + 58, WODA.y + 6]}>
            <circle cx={WODA.x} cy={WODA.y + 8} r={48} fill="transparent" />
            <Rownanie x={WODA.x + 52} y={WODA.y + 32} t={["H2O"]} size={FS.small} color={C.muted} />
          </SvgPart>
        )}

        {/* podpisy pod cząsteczkami */}
        {u < 0.2 ? (
          <>
            <Tekst x={X0 + 2.5 * S} y={Y + S + 48} anchor="middle" size={FS.small} color={C.muted}>
              glicyna
            </Tekst>
            <Tekst x={X0 + 8.5 * S + 10} y={Y + S + 48} anchor="middle" size={FS.small} color={C.muted}>
              glicyna
            </Tekst>
          </>
        ) : (
          <Tekst x={poz[3]![0] - 40} y={Y + S + 48} anchor="middle" size={FS.small} color={C.muted} opacity={clamp((u - 0.6) / 0.4, 0, 1)}>
            dipeptyd
          </Tekst>
        )}
        {zazn > 0.5 && u < 0.6 && (
          <>
            <Tekst x={(poz[8]![0] + poz[9]![0]) / 2} y={Y - 30} anchor="middle" size={FS.small} color={C.accent}>
              –OH
            </Tekst>
            <Tekst x={poz[10]![0]} y={Y - 30} anchor="middle" size={FS.small} color={C.accent}>
              H
            </Tekst>
          </>
        )}
      </g>

      {/* ── łańcuch białka ── */}
      {widokL > 0 && (
        <SvgPart id="lancuch" anchor={[470, 90]} opacity={widokL}>
          {(() => {
            const pts = Array.from({ length: N_KOR }, (_, i) => {
              const lx = 300 + (i - (N_KOR - 1) / 2) * 34;
              const ly = 196;
              const [zx, zy] = ZWOJ[i]!;
              return [lerp(lx, 300 + zx * 1.25, zwin), lerp(ly, 230 + zy * 1.25, zwin)] as [number, number];
            });
            return (
              <g>
                <polyline points={pts.map((q) => q.join(",")).join(" ")} fill="none" stroke={BIALKO} strokeWidth={5} strokeLinejoin="round" opacity={0.7} />
                {pts.slice(1).map((q, i) => {
                  const a = pts[i]!;
                  return <circle key={`p${i}`} cx={(a[0] + q[0]) / 2} cy={(a[1] + q[1]) / 2} r={3.2} fill={C.accent} />;
                })}
                {pts.map((q, i) => (
                  <circle key={i} cx={q[0]} cy={q[1]} r={13} fill={BIALKO} stroke={C.ink} strokeWidth={1.2} />
                ))}
                <Tekst x={300} y={346} anchor="middle" size={FS.small} color={C.muted}>
                  {zwin < 0.5 ? "koralik = reszta aminokwasu · kropka = wiązanie peptydowe" : "łańcuch zwija się w określony kształt"}
                </Tekst>
              </g>
            );
          })()}
        </SvgPart>
      )}

      {/* ── równanie i licznik atomów ── */}
      <Rownanie
        x={300}
        y={392}
        anchor="middle"
        size={21}
        t={pokazPo ? ["NH2–CH2–CO–NH–CH2–COOH", "+", "H2O"] : ["NH2–CH2–COOH", "+", "NH2–CH2–COOH"]}
      />
      <SvgPart id="licznik" anchor={[580, 430]}>
        <rect x={14} y={412} width={572} height={150} rx={14} fill={C.panel} stroke={C.line} />
        {(["C", "H", "N", "O"] as const).map((el, k) => {
          const x = 250 + k * 92;
          return (
            <g key={el}>
              <Atom x={x} y={440} el={el} r={promien(el) * 0.85} />
              <Tekst x={x} y={494} anchor="middle" size={FS.txt} weight={700}>
                {String(przed[el])}
              </Tekst>
              <Tekst x={x} y={540} anchor="middle" size={FS.txt} weight={700} color={pokazPo ? C.text : C.dim}>
                {pokazPo ? (wod[el] ? `${dip[el]} + ${wod[el]}` : String(dip[el])) : "?"}
              </Tekst>
            </g>
          );
        })}
        <Tekst x={28} y={494} size={FS.small} color={C.muted}>
          przed: 2 glicyny
        </Tekst>
        <Tekst x={28} y={540} size={FS.small} color={C.muted}>
          {pokazPo ? "po: dipeptyd + woda" : "po reakcji"}
        </Tekst>
      </SvgPart>
      <Tekst x={300} y={590} anchor="middle" size={FS.small} color={pokazPo ? C.accent : C.dim}>
        {pokazPo ? "atomów jest tyle samo – zmieniły się tylko połączenia" : "policz atomy każdego pierwiastka"}
      </Tekst>
    </SvgStage>
  );
}
