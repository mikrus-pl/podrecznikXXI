/**
 * Krzyżówka jednogenowa – szachownica Punnetta (2D, SVG).
 * U góry rodzic, którego gamety stoją nad kolumnami (u człowieka: tata i plemniki), z lewej rodzic, którego gamety
 * stoją przy wierszach (mama i komórki jajowe). Para alleli rodzica rozdziela się do dwóch gamet (I prawo Mendla),
 * gamety „zjeżdżają” do pól, a licznik pod szachownicą podaje stosunek genotypów i fenotypów – liczony z czterech pól.
 *
 * Elementy (id → YAML `parts`): rodzice, gamety, szachownica, licznik.
 * Stan (`state` / `controls` / `params`):
 *   tryb    ("gen")  – "gen" (groch: A – nasiona żółte, a – zielone) | "plec" (XX × XY) |
 *                      "muko" (mukowiscydoza: A – allel prawidłowy, a – z mutacją) | "hemo" (hemofilia: Xᴴ, Xʰ, Y),
 *   ojciec  ("Aa")   – genotyp rodzica u góry: "AA" | "Aa" | "aa"; w trybie "hemo": "HY" | "hY"; w "plec" stały XY,
 *   matka   ("Aa")   – genotyp rodzica z lewej: "AA" | "Aa" | "aa"; w trybie "hemo": "HH" | "Hh" | "hh"; w "plec" stały XX,
 *   pokaz   (3)      – ile widać: 0 – sami rodzice, 1 – gamety, 2 – wypełniona szachownica, 3 – także licznik.
 * Tryby grup krwi (dopisał zespół b78; dawne tryby bez zmian):
 *   tryb "ab0" – allele Iᴬ, Iᴮ (kodominujące) i i (recesywny); ojciec/matka: "AA" | "AO" | "BB" | "BO" | "AB" | "OO"
 *                (O = allel i), w polach grupa krwi A, B, AB albo 0;
 *   tryb "rh"  – allele D (Rh+, dominujący) i d (Rh−); ojciec/matka: "DD" | "Dd" | "dd".
 *   Przy grupach krwi podpis rodzica podaje też jego grupę („tata, AB”).
 * Animacja (ok. 1,6 s) rusza tylko po zmianie rodziców, trybu albo etapu i sama staje.
 */
import type { ReactNode } from "react";
import { SvgPart, SvgStage, smooth, useScene, useSceneValue } from "../kit";
import { B, FONT, clamp, lerp } from "./svg-wspolne";
import { krzyzuj, licznik, napisGenotypu, opisPola, rodzic, uporzadkuj, useJedenPrzebieg, type Allel, type Tryb } from "./krzyzowka-mendla-wspolne";

const VB_W = 520;
const VB_H = 552;

/* siatka */
const GX = 152;
const GY = 146;
const CW = 180;
const CH = 120;
const colX = (k: number) => GX + CW * (k + 0.5);
const rowY = (w: number) => GY + CH * (w + 0.5);
/* gamety */
const TOP_Y = 112;
const LEFT_X = 120;
const GR = 25;
/* rodzice */
const TOP_CHIP = { x: GX + CW - 80, y: 4, w: 160, h: 62 };
/* rodzic „z boku” stoi w lewym górnym rogu, nad swoimi gametami */
const LEFT_CHIP = { x: 4, y: 72, w: 134, h: 64 };

const TRYBY: Tryb[] = ["gen", "plec", "muko", "hemo", "ab0", "rh"];

/** szerokość allelu w zapisie (jednostki viewBox) */
const szer = (a: Allel, fs: number) => fs * (0.68 + (a.sup ? 0.42 : 0));

/** Genotyp albo pojedynczy allel: kolorowe litery, indeks górny mniejszą czcionką; wyśrodkowany w (x, y). */
function Litery({ x, y, allele, fs, opacity }: { x: number; y: number; allele: Allel[]; fs: number; opacity?: number }) {
  const total = allele.reduce((s, a) => s + szer(a, fs), 0);
  let cx = x - total / 2;
  const out: ReactNode[] = [];
  allele.forEach((a, i) => {
    out.push(
      <text key={i} x={cx} y={y + fs * 0.35} fontSize={fs} fontWeight={700} fill={a.color} fontFamily={FONT}>
        {a.base}
        {a.sup && (
          <tspan dy={-fs * 0.36} fontSize={fs * 0.62}>
            {a.sup}
          </tspan>
        )}
      </text>,
    );
    cx += szer(a, fs);
  });
  return (
    <g opacity={opacity} pointerEvents="none">
      {out}
    </g>
  );
}

function Txt({ x, y, children, size = 21, color = B.muted, anchor = "middle", weight = 400, opacity }: { x: number; y: number; children: ReactNode; size?: number; color?: string; anchor?: "start" | "middle" | "end"; weight?: number; opacity?: number }) {
  return (
    <text x={x} y={y} textAnchor={anchor} fontSize={size} fontWeight={weight} fill={color} fontFamily={FONT} opacity={opacity} pointerEvents="none">
      {children}
    </text>
  );
}

export default function KrzyzowkaMendla() {
  const scene = useScene();
  const trybRaw = String(useSceneValue("tryb", "gen"));
  const tryb: Tryb = (TRYBY as string[]).includes(trybRaw) ? (trybRaw as Tryb) : "gen";
  const vO = String(useSceneValue("ojciec", "Aa"));
  const vM = String(useSceneValue("matka", "Aa"));
  const pokaz = clamp(Math.round(Number(useSceneValue<number>("pokaz", 3))), 0, 3);

  const ojciec = rodzic(tryb, "ojciec", vO);
  const matka = rodzic(tryb, "matka", vM);
  const pola = krzyzuj(ojciec, matka);
  const wiersze = licznik(tryb, pola);

  const key = `${tryb}|${napisGenotypu(ojciec)}|${napisGenotypu(matka)}|${Math.min(pokaz, 2)}`;
  const t = useJedenPrzebieg(key, pokaz >= 2 ? 1.6 : 0.7, scene.motion !== 0);

  // etap 1: allele rozchodzą się z rodzica do gamet; etap 2: gamety zjeżdżają do pól
  const split = pokaz === 0 ? 0 : pokaz === 1 ? smooth(t) : smooth(clamp(t / 0.3, 0, 1));
  const slide = pokaz < 2 ? 0 : smooth(clamp((t - 0.32) / 0.53, 0, 1));
  const filled = pokaz < 2 ? 0 : smooth(clamp((t - 0.82) / 0.18, 0, 1));

  const czlowiek = tryb !== "gen";
  const krew = tryb === "ab0" || tryb === "rh";
  // przy grupach krwi podpis rodzica podaje też jego grupę, np. „tata, AB”
  const grupaRodzica = (g: [Allel, Allel]) => opisPola(tryb, uporzadkuj(g[0], g[1])).wiersze[0]!.replace("grupa ", "");
  const nazwaO = krew ? `tata, ${grupaRodzica(ojciec)}` : czlowiek ? "tata" : "rodzic 1";
  const nazwaM = krew ? `mama, ${grupaRodzica(matka)}` : czlowiek ? "mama" : "rodzic 2";
  const fsChip = tryb === "hemo" ? 27 : 30;

  const topChipC = { x: TOP_CHIP.x + TOP_CHIP.w / 2, y: TOP_CHIP.y + 44 };
  const leftChipC = { x: LEFT_CHIP.x + LEFT_CHIP.w / 2, y: LEFT_CHIP.y + 46 };
  /* podpis gamet z boku: na lewo od nich, na wysokości środka szachownicy */
  const sideLabel = { x: 47, y: GY + CH };

  const opis = `Szachownica Punnetta: ${nazwaO} ${napisGenotypu(ojciec)}, ${nazwaM} ${napisGenotypu(matka)}.${pokaz >= 3 ? ` ${wiersze.map(([a, b]) => `${a} ${b}`).join("; ")}.` : ""}`;

  return (
    <SvgStage viewBox={`0 0 ${VB_W} ${VB_H}`} role="img" aria-label={opis}>
      {/* ───── rodzice ───── */}
      <SvgPart id="rodzice" anchor={[TOP_CHIP.x - 24, TOP_CHIP.y + 30]}>
        <rect {...TOP_CHIP} rx={14} fill={B.panel} stroke={B.line} strokeWidth={1.5} />
        <Txt x={topChipC.x} y={TOP_CHIP.y + 23}>
          {nazwaO}
        </Txt>
        <Litery x={topChipC.x} y={topChipC.y} allele={ojciec} fs={fsChip} />
        <rect {...LEFT_CHIP} rx={14} fill={B.panel} stroke={B.line} strokeWidth={1.5} />
        <Txt x={leftChipC.x} y={LEFT_CHIP.y + 24}>
          {nazwaM}
        </Txt>
        <Litery x={leftChipC.x} y={leftChipC.y} allele={matka} fs={fsChip} />
      </SvgPart>

      {/* ───── gamety ───── */}
      <SvgPart id="gamety" anchor={[GX + CW * 2 - 6, TOP_Y - 30]}>
        {pokaz >= 1 && (
          <>
            <Txt x={GX + CW} y={TOP_Y + 7} color={B.dim} opacity={split}>
              {czlowiek ? "plemniki" : "gamety"}
            </Txt>
            {czlowiek ? (
              <>
                <Txt x={sideLabel.x} y={sideLabel.y - 4} color={B.dim} opacity={split}>
                  komórki
                </Txt>
                <Txt x={sideLabel.x} y={sideLabel.y + 20} color={B.dim} opacity={split}>
                  jajowe
                </Txt>
              </>
            ) : (
              <Txt x={sideLabel.x} y={sideLabel.y + 7} color={B.dim} opacity={split}>
                gamety
              </Txt>
            )}
          </>
        )}
        {[0, 1].map((k) => {
          // gameta ojca nad kolumną k
          const x = lerp(topChipC.x, colX(k), split);
          const y = lerp(topChipC.y, TOP_Y, split);
          return (
            <g key={`o${k}`} opacity={pokaz === 0 ? 0 : clamp(split * 3, 0, 1)}>
              <circle cx={x} cy={y} r={GR} fill="#1d1c2b" stroke={ojciec[k]!.color} strokeWidth={2.5} />
              <Litery x={x} y={y} allele={[ojciec[k]!]} fs={25} />
            </g>
          );
        })}
        {[0, 1].map((w) => {
          // gameta matki przy wierszu w
          const x = lerp(leftChipC.x, LEFT_X, split);
          const y = lerp(leftChipC.y, rowY(w), split);
          return (
            <g key={`m${w}`} opacity={pokaz === 0 ? 0 : clamp(split * 3, 0, 1)}>
              <circle cx={x} cy={y} r={GR} fill="#1d1c2b" stroke={matka[w]!.color} strokeWidth={2.5} />
              <Litery x={x} y={y} allele={[matka[w]!]} fs={25} />
            </g>
          );
        })}
      </SvgPart>

      {/* ───── szachownica ───── */}
      <SvgPart id="szachownica" anchor={[GX + 4, GY + 4]}>
        {pola.map((p) => {
          const o = opisPola(tryb, p.genotyp);
          const x = GX + CW * p.kol;
          const y = GY + CH * p.wiersz;
          const cx = colX(p.kol);
          const cy = rowY(p.wiersz);
          const dwa = o.wiersze.length > 1;
          return (
            <g key={`${p.kol}${p.wiersz}`}>
              <rect x={x + 3} y={y + 3} width={CW - 6} height={CH - 6} rx={12} fill={filled > 0 ? o.color : "#ffffff"} fillOpacity={filled > 0 ? 0.13 * filled : 0.03} stroke={B.line} strokeWidth={1.5} />
              {filled < 1 && pokaz < 2 && (
                <Txt x={cx} y={cy + 12} size={34} color={B.dim}>
                  ?
                </Txt>
              )}
              {filled > 0 && (
                <g opacity={filled}>
                  <Litery x={cx} y={cy - (dwa ? 28 : 18)} allele={p.genotyp} fs={tryb === "hemo" ? 29 : 32} />
                  {tryb === "gen" ? (
                    <>
                      <circle cx={cx - 42} cy={cy + 20} r={12} fill={o.color} stroke="#16151f" strokeWidth={1.5} />
                      <Txt x={cx - 23} y={cy + 28} anchor="start" size={22} color={B.text}>
                        {o.wiersze[0]}
                      </Txt>
                    </>
                  ) : (
                    o.wiersze.map((s, i) => (
                      <Txt key={i} x={cx} y={cy + (dwa ? 12 : 26) + i * 25} size={21} color={B.text}>
                        {s}
                      </Txt>
                    ))
                  )}
                </g>
              )}
            </g>
          );
        })}
        {/* gamety w drodze do pól */}
        {slide > 0 &&
          filled < 1 &&
          pola.map((p) => {
            const cx = colX(p.kol);
            const cy = rowY(p.wiersz);
            const a = ojciec[p.kol]!;
            const b = matka[p.wiersz]!;
            const ax = cx - 20;
            const ay = lerp(TOP_Y, cy - 8, slide);
            const bx = lerp(LEFT_X, cx + 20, slide);
            const by = cy - 8;
            return (
              <g key={`s${p.kol}${p.wiersz}`} opacity={(1 - filled) * 0.95}>
                <circle cx={ax} cy={ay} r={18} fill="#1d1c2b" stroke={a.color} strokeWidth={2} />
                <Litery x={ax} y={ay} allele={[a]} fs={21} />
                <circle cx={bx} cy={by} r={18} fill="#1d1c2b" stroke={b.color} strokeWidth={2} />
                <Litery x={bx} y={by} allele={[b]} fs={21} />
              </g>
            );
          })}
      </SvgPart>

      {/* ───── licznik ───── */}
      <SvgPart id="licznik" anchor={[26, GY + CH * 2 + 34]}>
        <rect x={6} y={GY + CH * 2 + 10} width={VB_W - 12} height={VB_H - (GY + CH * 2 + 10) - 6} rx={14} fill={B.panel} stroke={B.line} strokeWidth={1.5} />
        {pokaz >= 3 ? (
          <>
            {wiersze.map(([a, b], i) => (
              <text key={i} x={52} y={GY + CH * 2 + 44 + i * 30} fontSize={21} fontFamily={FONT} pointerEvents="none">
                <tspan fill={B.muted}>{a} </tspan>
                <tspan fill={B.text} fontWeight={600}>
                  {b}
                </tspan>
              </text>
            ))}
            {/* cztery pola = cztery równe części (po 25%) */}
            <g>
              {[...pola]
                .sort((a, b) => a.genotyp[0].rank * 10 + a.genotyp[1].rank - (b.genotyp[0].rank * 10 + b.genotyp[1].rank))
                .map((p) => opisPola(tryb, p.genotyp))
                .map((o, i) => (
                  <rect key={i} x={52 + i * 114} y={VB_H - 34} width={110} height={18} rx={6} fill={o.color} fillOpacity={0.85} />
                ))}
            </g>
          </>
        ) : (
          <Txt x={VB_W / 2} y={GY + CH * 2 + 90} size={21} color={B.dim}>
            {pokaz === 2 ? "Policz pola: jakie genotypy i cechy?" : "Tu pojawi się wynik krzyżówki."}
          </Txt>
        )}
      </SvgPart>
    </SvgStage>
  );
}
