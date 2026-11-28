/**
 * Tablica jednostek (SVG): długość, masa, pieniądze.
 *
 * Jedna tablica rzędów: każda kolumna jest 10 razy większa od kolumny po prawej. Nad niektórymi kolumnami stoją
 * jednostki (km – m – dm – cm – mm, t – kg – dag – g, zł – gr). Wielkość leży w tablicy cyframi – cyfry się nie
 * ruszają, bo to ciągle ta sama długość (masa, kwota). Wybór jednostki przestawia przecinek: stawiamy go tuż za
 * kolumną tej jednostki, a puste miejsca do przecinka wypełniają zera (3 m 25 cm = 3,25 m = 325 cm).
 * Klik w nazwę jednostki nad kolumną wybiera jednostkę odczytu. Przyciski ▲ ▼ nad i pod kolumnami dokładają lub zabierają jedną jednostkę danego rzędu.
 * Pasek-linijka pokazuje wielkość jako całe jednostki (np. metry) i kawałek następnej podzielony na 10 części.
 *
 * Elementy (id → YAML `parts`): tablica, jednostka, przecinek, odczyt, miarka.
 * Stan: uklad ("dlugosc" | "masa" | "pieniadze"), wartosc (liczba) i w (jej jednostka, np. 325 i "cm"),
 * jednostka (w jakiej jednostce czytamy, np. "m"), para (wyrażenie dwumianowane, np. "m-cm"; "" – bez),
 * zakres (najmniejsza i największa pokazana jednostka, np. "m-mm"), miarka (bool), strzalki (bool – przyciski ▲ ▼).
 */
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { useElementSize, viewWidth } from "./plansza";
import { fmt } from "./wspolne-2d";
import { FONT, FONT_NUM, KD, P, textW } from "./setka-dziesietna-wspolne";

const H = 450;

type Unit = { n: string; p: number; nazwa: string };
const UKLADY: Record<string, { units: Unit[]; max: number }> = {
  dlugosc: {
    units: [
      { n: "km", p: 6, nazwa: "kilometr" },
      { n: "m", p: 3, nazwa: "metr" },
      { n: "dm", p: 2, nazwa: "decymetr" },
      { n: "cm", p: 1, nazwa: "centymetr" },
      { n: "mm", p: 0, nazwa: "milimetr" },
    ],
    max: 99_999_999,
  },
  masa: {
    units: [
      { n: "t", p: 6, nazwa: "tona" },
      { n: "kg", p: 3, nazwa: "kilogram" },
      { n: "dag", p: 1, nazwa: "dekagram" },
      { n: "g", p: 0, nazwa: "gram" },
    ],
    max: 99_999_999,
  },
  pieniadze: {
    units: [
      { n: "zł", p: 2, nazwa: "złoty" },
      { n: "gr", p: 0, nazwa: "grosz" },
    ],
    max: 99_999,
  },
};

/** kolor kolumny względem wybranej jednostki: całość żółta, dziesiątki niebieskie, dziesiąte miętowe, setne fioletowe */
function placeColor(rel: number): string {
  if (rel === 0) return KD.calosc;
  if (rel === 1) return KD.dziesiatki;
  if (rel === -1) return KD.dziesiate;
  if (rel === -2) return KD.setne;
  return P.muted;
}

/** `ile` (w najmniejszej jednostce układu) zapisane w jednostce o rzędzie `up` */
function wJednostce(ile: number, up: number, pieniadze: boolean): string {
  const base = 10 ** up;
  const c = Math.floor(ile / base);
  const r = ile % base;
  if (!r) return fmt(c);
  let frac = String(r).padStart(up, "0").replace(/0+$/, "");
  if (pieniadze && frac.length < 2) frac = frac.padEnd(2, "0");
  return `${fmt(c)},${frac}`;
}

export default function TablicaJednostek() {
  const scene = useScene();
  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const W = viewWidth(size, H, 460, 960);

  const ukladKey = String(useSceneValue("uklad", "dlugosc"));
  const uk = UKLADY[ukladKey] ?? UKLADY.dlugosc!;
  const pieniadze = ukladKey === "pieniadze";
  const unitBy = (n: unknown) => uk.units.find((u) => u.n === String(n));
  const wUnit = unitBy(useSceneValue("w", uk.units[uk.units.length - 1]!.n)) ?? uk.units[uk.units.length - 1]!;
  const wart = Math.max(0, Number(useSceneValue("wartosc", 0)) || 0);
  const ile = Math.min(uk.max, Math.round(wart * 10 ** wUnit.p));
  const jUnit = unitBy(useSceneValue("jednostka", wUnit.n)) ?? wUnit;
  const paraRaw = String(useSceneValue("para", "") ?? "").split("-");
  const para = paraRaw.length === 2 ? [unitBy(paraRaw[0]), unitBy(paraRaw[1])] : null;
  const pBig = para?.[0] && para?.[1] && para[0].p > para[1].p ? para[0] : null;
  const pSmall = pBig ? para![1]! : null;
  const zakres = String(useSceneValue("zakres", "") ?? "").split("-");
  const zHi = unitBy(zakres[0]) ?? uk.units[0]!;
  const zLo = unitBy(zakres[1]) ?? uk.units[uk.units.length - 1]!;
  const miarka = !!useSceneValue("miarka", true);
  const strzalki = useSceneValue<unknown>("strzalki", true) !== false;

  // kolumny: od zakresu (i od cyfr, które naprawdę są w liczbie) – od lewej najwyższy rząd
  const digitsLen = String(ile).length;
  const hi = Math.max(zHi.p, digitsLen - 1, jUnit.p, wUnit.p);
  const lo = Math.min(zLo.p, jUnit.p);
  const places = Array.from({ length: hi - lo + 1 }, (_, i) => hi - i);
  const nCol = places.length;
  const cw = Math.min(104, (W - 40) / nCol);
  const x0 = (W - nCol * cw) / 2;
  const colX = (p: number) => x0 + (hi - p) * cw + cw / 2;
  const fs = Math.min(46, cw * 0.6);

  // cyfry: od najwyższej niezerowej (albo od kolumny jednostki) do najniższej niezerowej (albo do jednostki)
  const digit = (p: number) => Math.floor(ile / 10 ** p) % 10;
  const topNZ = ile > 0 ? digitsLen - 1 : 0;
  let lowNZ = 0;
  while (lowNZ < topNZ && digit(lowNZ) === 0) lowNZ++;
  if (ile === 0) lowNZ = 0;
  const from = Math.max(topNZ, jUnit.p);
  const to = Math.min(lowNZ, jUnit.p);
  const shown = places.filter((p) => p <= from && p >= to);
  const isGhost = (p: number) => ile === 0 || p > topNZ || p < lowNZ;

  const setIle = (v: number) => {
    const nv = Math.min(uk.max, Math.max(0, v));
    // zapisujemy w najmniejszej pokazanej jednostce, żeby suwaki/kroki dalej działały
    scene.setValue("wartosc", nv / 10 ** wUnit.p);
  };

  // odczyty
  const odczyt = `${wJednostce(ile, jUnit.p, pieniadze)} ${jUnit.n}`;
  let dwum = "";
  if (pBig && pSmall) {
    const X = Math.floor(ile / 10 ** pBig.p);
    const rest = ile % 10 ** pBig.p;
    const Y = wJednostce(rest, pSmall.p, false);
    dwum = X && rest ? `${fmt(X)} ${pBig.n} ${Y} ${pSmall.n}` : X ? `${fmt(X)} ${pBig.n}` : `${Y} ${pSmall.n}`;
  }
  const chain: string[] = [];
  if (dwum) chain.push(dwum);
  chain.push(odczyt);
  if (pBig && pBig.n !== jUnit.n) chain.push(`${wJednostce(ile, pBig.p, pieniadze)} ${pBig.n}`);
  if (pSmall && pSmall.n !== jUnit.n) chain.push(`${wJednostce(ile, pSmall.p, false)} ${pSmall.n}`);
  const bigLine = [...new Set(chain)].join(" = ");
  const bigFs = Math.min(34, Math.max(22, (W - 40) / (bigLine.length * 0.62)));
  const others = uk.units
    .filter((u) => u.p <= hi && u.p >= lo && !chain.some((c) => c.endsWith(` ${u.n}`)))
    .map((u) => `${wJednostce(ile, u.p, u.n === "zł")} ${u.n}`)
    .filter((t) => !/,\d{4,}/.test(t)); // bez bardzo długich ułamków (0,00001 km)
  let otherLine = others.length ? `= ${others.join(" = ")}` : "";
  while (otherLine && textW(otherLine, 19) > W - 40) {
    others.pop();
    otherLine = others.length ? `= ${others.join(" = ")}` : "";
  }

  // pasek-linijka: całe jednostki (najwyżej 10) i kawałek następnej podzielony na 10 części
  let barUnit = pBig ?? jUnit;
  while (ile / 10 ** barUnit.p > 10 && uk.units.some((u) => u.p > barUnit.p)) barUnit = [...uk.units].reverse().find((u) => u.p > barUnit.p)!;
  while (ile > 0 && ile / 10 ** barUnit.p < 0.1 && uk.units.some((u) => u.p < barUnit.p)) barUnit = uk.units.find((u) => u.p < barUnit.p)!;
  const q = ile / 10 ** barUnit.p;
  const whole = Math.floor(q + 1e-9);
  const part = q - whole;
  const showBar = miarka && q <= 10 && ile > 0;
  const blocks = Math.max(1, Math.ceil(q - 1e-9));
  const blockW = Math.min(150, (W - 60) / Math.max(blocks, 2.2));
  const barX = (W - blocks * blockW) / 2;
  const Y_BAR = 318;

  const Y_HEAD = 34;
  const Y_UP = 64;
  const Y_DIG = 128;
  const Y_DN = 176;
  const commaX = colX(jUnit.p) + cw / 2;

  return (
    <SvgStage ref={svgRef} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Tablica jednostek: ${bigLine}`}>
      <style>{`
        .tj-move { transition: transform .45s cubic-bezier(.3,.7,.2,1); }
        .tj-pop { animation: tj-pop .4s ease-out both; }
        @keyframes tj-pop { from { opacity: 0; } to { opacity: 1; } }
        .tj-btn { cursor: pointer; }
        .tj-btn:hover rect { fill-opacity: .16; }
        @media (prefers-reduced-motion: reduce) { .tj-move { transition: none; } .tj-pop { animation: none; } }
      `}</style>

      <SvgPart id="tablica" anchor={[x0 + nCol * cw + 2, Y_HEAD + 30]}>
        {places.map((p) => {
          const u = uk.units.find((v) => v.p === p);
          const rel = p - jUnit.p;
          const x = colX(p);
          const color = placeColor(rel);
          return (
            <g key={p}>
              <rect x={x - cw / 2 + 2} y={Y_HEAD + 52 - 30} width={cw - 4} height={Y_DN - Y_HEAD - 44} rx={9} fill={color} fillOpacity={u ? 0.08 : 0.04} stroke={P.faint} strokeWidth={1} />
              <text x={x} y={Y_HEAD} textAnchor="middle" fontSize={u ? 21 : 15} fontWeight={700} fill={u ? P.text : P.dim} fontFamily={FONT}>
                {u ? u.n : "·"}
              </text>
            </g>
          );
        })}
        {/* nawiasy wyrażenia dwumianowanego pod tablicą */}
        {pBig && pSmall && (
          <g pointerEvents="none">
            {[
              [hi, pBig.p, pBig.n],
              [pBig.p - 1, Math.max(lo, pSmall.p), pSmall.n],
            ].map(([a, b, n]) => {
              const xa = colX(a as number) - cw / 2 + 6;
              const xb = colX(b as number) + cw / 2 - 6;
              return (
                <path key={n as string} d={`M${xa},${Y_DN + 18} L${xa},${Y_DN + 24} L${xb},${Y_DN + 24} L${xb},${Y_DN + 18}`} fill="none" stroke={P.muted} strokeWidth={2} />
              );
            })}
          </g>
        )}
      </SvgPart>

      {/* klik w nazwę jednostki: czytamy w tej jednostce */}
      {places.map((p) => {
        const u = uk.units.find((v) => v.p === p);
        return u ? (
          <rect
            key={`h${p}`}
            className="tj-btn"
            x={colX(p) - cw / 2 + 2}
            y={Y_HEAD - 24}
            width={cw - 4}
            height={34}
            fill="transparent"
            onClick={(e) => {
              e.stopPropagation();
              scene.setValue("jednostka", u.n);
            }}
          />
        ) : null;
      })}

      {/* kolumna wybranej jednostki */}
      <SvgPart id="jednostka" anchor={[colX(jUnit.p) - cw / 2 + 8, Y_HEAD + 32]}>
        <g className="tj-move" style={{ transform: `translateX(${colX(jUnit.p)}px)` }}>
          <rect x={-cw / 2 + 2} y={Y_HEAD + 52 - 30} width={cw - 4} height={Y_DN - Y_HEAD - 44} rx={9} fill="none" stroke={P.accent} strokeWidth={2.5} />
          <rect x={-cw / 2 + 2} y={Y_HEAD - 22} width={cw - 4} height={30} rx={8} fill={P.accent} fillOpacity={0.16} />
        </g>
      </SvgPart>

      {/* cyfry – nie ruszają się */}
      {shown.map((p) => {
        const ghost = isGhost(p);
        return (
          <text
            key={`d${p}-${ghost}`}
            className={ghost ? "tj-pop" : undefined}
            x={colX(p)}
            y={Y_DIG}
            textAnchor="middle"
            fontSize={fs}
            fontWeight={700}
            fill={ghost ? P.accent : placeColor(p - jUnit.p)}
            fillOpacity={ghost ? 0.85 : 1}
            fontFamily={FONT_NUM}
            pointerEvents="none"
          >
            {digit(p)}
          </text>
        );
      })}

      {/* przecinek – skacze za kolumnę wybranej jednostki */}
      <SvgPart id="przecinek" anchor={[commaX + 14, Y_DIG + 22]}>
        <g className="tj-move" style={{ transform: `translateX(${commaX}px)` }}>
          <text x={0} y={Y_DIG + 4} textAnchor="middle" fontSize={fs * 1.1} fontWeight={700} fill={P.accent} opacity={jUnit.p > to ? 1 : 0.25} fontFamily={FONT_NUM}>
            ,
          </text>
          <rect x={-14} y={Y_DIG - 30} width={28} height={44} fill="transparent" />
        </g>
      </SvgPart>

      {/* ▲ ▼ – dokładamy / zabieramy jedną jednostkę danego rzędu */}
      {strzalki &&
        places.map((p) => (
          <g key={`b${p}`}>
            <g className="tj-btn" onClick={(e) => (e.stopPropagation(), setIle(ile + 10 ** p))}>
              <rect x={colX(p) - Math.min(20, cw * 0.36)} y={Y_UP - 18} width={Math.min(40, cw * 0.72)} height={26} rx={8} fill={P.text} fillOpacity={0.07} />
              <path d={`M${colX(p) - 7},${Y_UP} L${colX(p)},${Y_UP - 9} L${colX(p) + 7},${Y_UP} Z`} fill={P.muted} />
            </g>
            <g className="tj-btn" onClick={(e) => (e.stopPropagation(), setIle(ile - 10 ** p))}>
              <rect x={colX(p) - Math.min(20, cw * 0.36)} y={Y_DN - 16} width={Math.min(40, cw * 0.72)} height={26} rx={8} fill={P.text} fillOpacity={0.07} />
              <path d={`M${colX(p) - 7},${Y_DN - 6} L${colX(p)},${Y_DN + 3} L${colX(p) + 7},${Y_DN - 6} Z`} fill={ile >= 10 ** p ? P.muted : P.dim} />
            </g>
          </g>
        ))}

      {/* odczyt */}
      <SvgPart id="odczyt" anchor={[W / 2 + Math.min(W / 2 - 24, (bigLine.length * bigFs * 0.62) / 2 + 22), Y_DN + 62]}>
        <text x={W / 2} y={Y_DN + 74} textAnchor="middle" fontSize={bigFs} fontWeight={700} fill={P.text} fontFamily={FONT_NUM}>
          {bigLine}
        </text>
        {otherLine && (
          <text x={W / 2} y={Y_DN + 108} textAnchor="middle" fontSize={19} fill={P.muted} fontFamily={FONT}>
            {otherLine}
          </text>
        )}
      </SvgPart>

      {/* pasek-linijka */}
      {showBar && (
        <SvgPart id="miarka" anchor={[barX + blocks * blockW + 18, Y_BAR - 6]}>
          {Array.from({ length: blocks }, (_, i) => {
            const fill = i < whole ? 1 : part;
            const x = barX + i * blockW;
            return (
              <g key={i}>
                <rect x={x + 1} y={Y_BAR} width={blockW - 2} height={34} rx={4} fill="#ffffff" fillOpacity={0.04} stroke={P.faint} />
                {fill >= 1 ? (
                  <rect x={x + 1} y={Y_BAR} width={blockW - 2} height={34} rx={4} fill={KD.calosc} fillOpacity={0.85} />
                ) : (
                  <>
                    {Array.from({ length: 10 }, (_, k) => {
                      const f = Math.min(1, Math.max(0, fill * 10 - k));
                      return f > 0 ? (
                        <rect key={k} x={x + 1 + (k * (blockW - 2)) / 10} y={Y_BAR} width={((blockW - 2) / 10) * f} height={34} fill={f >= 1 ? KD.dziesiate : KD.setne} fillOpacity={0.9} />
                      ) : null;
                    })}
                    {Array.from({ length: 9 }, (_, k) => (
                      <line key={`l${k}`} x1={x + 1 + ((k + 1) * (blockW - 2)) / 10} x2={x + 1 + ((k + 1) * (blockW - 2)) / 10} y1={Y_BAR + 4} y2={Y_BAR + 30} stroke={P.faint} />
                    ))}
                  </>
                )}
                <text x={x + blockW / 2} y={Y_BAR + 58} textAnchor="middle" fontSize={blocks > 6 ? 16 : 18} fill={i < whole ? KD.calosc : P.muted} fontFamily={FONT}>
                  {i < whole ? `1 ${barUnit.n}` : `${wJednostce(Math.round(part * 10 ** barUnit.p), barUnit.p, pieniadze)} ${barUnit.n}`}
                </text>
              </g>
            );
          })}
        </SvgPart>
      )}
      {miarka && !showBar && ile > 0 && (
        <text x={W / 2} y={Y_BAR + 30} textAnchor="middle" fontSize={18} fill={P.dim} fontFamily={FONT}>
          (za dużo, żeby narysować na pasku)
        </text>
      )}

      <text x={W / 2} y={H - 18} textAnchor="middle" fontSize={17} fill={P.dim} fontFamily={FONT} pointerEvents="none">
        cyfry stoją – skacze tylko przecinek
      </text>
    </SvgStage>
  );
}
