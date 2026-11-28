/**
 * Uczciwa i ucięta oś diagramu słupkowego + tabela ↔ diagram (SVG).
 *
 * Tryb „wykres” – diagram słupkowy z tych samych danych. Suwak `start` przesuwa początek osi pionowej: od zera
 * wysokości słupków uczciwie pokazują, ile razy jedna liczba jest większa od drugiej; gdy oś „ucięto” (np. od 30),
 * małe różnice wyglądają na ogromne. Nad wykresem porównanie: „naprawdę … razy więcej”, „na rysunku … razy wyżej”.
 * Kliknięcie słupka pokazuje odczyt wartości na osi.
 * Tryb „tabela” – obok diagramu ta sama tabela: kliknięcie komórki podświetla jej słupek i odwrotnie.
 *
 * Elementy (id → YAML `parts`): os, slupek, odczyt, porownanie, tabela, komorka.
 * Stan (`params` / `state` / `controls`):
 *   dane ("wydatki" | "bilety" | "sklepy"), start (początek osi pionowej), tryb ("wykres" | "tabela"),
 *   wybor (wybrany słupek: "r" albo "r,s" – wiersz i seria), porownaj ("a,b" – numery dwóch kategorii).
 */
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { FONT, P, liczba, useElementSize, viewWidth } from "./plansza";
import { useTween } from "./wspolne-2d";
import { Pill, useStepLocal } from "./zegar-skoki-wspolne";

const H = 440;

interface Dane {
  tytul: string;
  kat: string[];
  krotko: string[];
  serie: { nazwa: string; v: number[] }[];
  krok: number;
  max: number;
  grosze?: boolean;
  naglowek: string;
}

const DANE: Record<string, Dane> = {
  wydatki: {
    tytul: "Wydatki Wiktora (zł)",
    kat: ["styczeń", "luty", "marzec", "kwiecień", "maj"],
    krotko: ["sty", "lut", "mar", "kwi", "maj"],
    serie: [{ nazwa: "wydatki", v: [35, 20, 45, 30, 50] }],
    krok: 5,
    max: 50,
    naglowek: "Miesiąc",
  },
  bilety: {
    tytul: "Bilety do aquaparku (zł)",
    kat: ["normalny", "ulgowy", "rodzinny"],
    krotko: ["normalny", "ulgowy", "rodzinny"],
    serie: [
      { nazwa: "dni powszednie", v: [34, 24, 98] },
      { nazwa: "weekend", v: [42, 29, 118] },
    ],
    krok: 20,
    max: 120,
    grosze: true,
    naglowek: "Bilet",
  },
  sklepy: {
    tytul: "Ceny w dwóch sklepach (zł)",
    kat: ["zeszyt A5", "blok techniczny", "klej", "kredki"],
    krotko: ["zeszyt", "blok", "klej", "kredki"],
    serie: [
      { nazwa: "„Kredka”", v: [3.5, 6.5, 4, 18.5] },
      { nazwa: "„Plastuś”", v: [4, 5.5, 4.5, 15] },
    ],
    krok: 2,
    max: 20,
    grosze: true,
    naglowek: "Produkt",
  },
};

const KOLORY = [P.x, P.y];

function razy(v: number): string {
  const s = liczba(v, 1);
  return `${s} ${Number.isInteger(Math.round(v * 10) / 10) ? (Math.round(v) === 1 ? "raz" : "razy") : "raza"}`;
}

export default function UczciwaOs() {
  const scene = useScene();
  const klucz = String(useSceneValue("dane", "wydatki"));
  const D = DANE[klucz] ?? DANE.wydatki!;
  const tryb = String(useSceneValue("tryb", "wykres"));
  const startRaw = Math.max(0, Number(useSceneValue("start", 0)) || 0);
  const start = Math.min(startRaw, D.max - D.krok);
  const wyborP = String(useSceneValue("wybor", ""));
  const porP = String(useSceneValue("porownaj", ""));
  const [wybor, setWybor] = useStepLocal(wyborP, `${klucz}|${wyborP}`);
  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const W = viewWidth(size, H, 440, 900);
  const narrow = W < 640;
  const tabela = tryb === "tabela";

  const fmt = (v: number) => (D.grosze && !Number.isInteger(v) ? v.toFixed(2).replace(".", ",") : liczba(v));
  const zl = (v: number) => `${fmt(v)} zł`;
  const wyb = wybor.split(",").map((x) => (x.trim() === "" ? NaN : Number(x)));
  const selR = Number.isFinite(wyb[0]) ? wyb[0]! : -1;
  const selS = Number.isFinite(wyb[1]) ? wyb[1]! : 0;
  const pick = (r: number, s: number) => (e: { stopPropagation: () => void }) => {
    e.stopPropagation();
    setWybor(selR === r && selS === s ? "" : `${r},${s}`);
  };

  const s0 = useTween([start], 6, scene.motion > 0)[0] ?? start;

  /* ── obszar wykresu ── */
  const tabW = tabela ? (narrow ? W - 24 : Math.min(400, W * 0.46)) : 0;
  const tabRows = D.kat.length + 1;
  const rowH = narrow ? 30 : 38;
  const tabH = tabRows * rowH;
  const cx0 = tabela && !narrow ? 12 + tabW + 64 : narrow ? 52 : 74;
  const cx1 = W - (narrow ? 14 : 28);
  const cTop = tabela ? (narrow ? 12 + tabH + 40 : 64) : narrow ? 92 : 96;
  const cBot = H - (narrow ? 44 : 50);
  const Y = (v: number) => cBot - ((Math.max(v, s0) - s0) / (D.max - s0)) * (cBot - cTop);
  const ticks: number[] = [];
  for (let t = Math.ceil(start / D.krok) * D.krok; t <= D.max + 1e-9; t += D.krok) ticks.push(Math.round(t * 100) / 100);
  const nS = D.serie.length;
  const groupW = (cx1 - cx0) / D.kat.length;
  const barW = Math.min(narrow ? 34 : 56, (groupW * 0.72) / nS);
  const barX = (r: number, s: number) => cx0 + groupW * (r + 0.5) - (nS * barW) / 2 + s * barW;

  /* porównanie dwóch słupków (pierwsza seria) */
  const vals = D.serie[0]!.v;
  let [pa, pb] = porP.split(",").map(Number) as [number, number];
  if (!Number.isFinite(pa) || !Number.isFinite(pb) || vals[pa] === undefined || vals[pb] === undefined) {
    pa = vals.indexOf(Math.max(...vals));
    pb = vals.indexOf(Math.min(...vals));
  }
  const va = vals[pa]!;
  const vb = vals[pb]!;
  const naprawde = va / vb;
  const hb = vb - start;
  const naRysunku = hb > 0 ? (va - start) / hb : Infinity;
  const ucieta = start > 0;

  const selV = selR >= 0 ? D.serie[selS]?.v[selR] : undefined;
  const fsCat = narrow ? 12.5 : 14;

  return (
    <SvgStage ref={svgRef} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`${D.tytul}; oś od ${start}`}>
      {/* ── porównanie (tryb wykres) ── */}
      {!tabela && (
        <SvgPart id="porownanie" anchor={[W - 30, 22]}>
          <g fontFamily={FONT} pointerEvents="none">
            <text x={W / 2} y={narrow ? 26 : 30} textAnchor="middle" fontSize={narrow ? 14.5 : 17} fill={P.text}>
              {`${D.krotko[pa]} : ${D.krotko[pb]} – naprawdę ${fmt(va)} : ${fmt(vb)} = ${razy(naprawde)} więcej`}
            </text>
            <text x={W / 2} y={narrow ? 52 : 60} textAnchor="middle" fontSize={narrow ? 14.5 : 17} fontWeight={700} fill={ucieta ? P.warn : P.accent}>
              {!ucieta
                ? "oś od zera – rysunek mówi prawdę"
                : Number.isFinite(naRysunku)
                  ? `na rysunku: ${fmt(va - start)} : ${fmt(vb - start)} = ${razy(naRysunku)} wyżej!`
                  : `na rysunku słupek „${D.krotko[pb]}” w ogóle zniknął!`}
            </text>
          </g>
        </SvgPart>
      )}

      {/* ── tabela ── */}
      {tabela && (
        <SvgPart id="tabela" anchor={[12 + tabW - 4, 10]}>
          <g fontFamily={FONT}>
            {Array.from({ length: tabRows }, (_, r) => {
              const y = 12 + r * rowH;
              const c0 = tabW - nS * (narrow ? 92 : 100);
              return (
                <g key={r}>
                  <rect x={12} y={y} width={tabW} height={rowH} fill={r === 0 ? "rgba(255,255,255,0.06)" : "transparent"} stroke={P.faint} pointerEvents="none" />
                  <text x={22} y={y + rowH / 2} dy="0.36em" fontSize={narrow ? 13 : 15} fontWeight={r === 0 || selR === r - 1 ? 700 : 500} fill={r === 0 ? P.muted : selR === r - 1 ? P.accent : P.text} pointerEvents="none">
                    {r === 0 ? D.naglowek : narrow ? D.krotko[r - 1] : D.kat[r - 1]}
                  </text>
                  {D.serie.map((s, si) => {
                    const x = 12 + c0 + si * (narrow ? 92 : 100);
                    const cw = narrow ? 92 : 100;
                    const on = r > 0 && selR === r - 1 && selS === si;
                    return (
                      <g key={si} style={{ cursor: r > 0 ? "pointer" : undefined }} onClick={r > 0 ? pick(r - 1, si) : undefined}>
                        <rect x={x} y={y} width={cw} height={rowH} fill={on ? P.accent : r === 0 ? "transparent" : KOLORY[si]} fillOpacity={on ? 0.25 : 0.06} stroke={on ? P.accent : P.faint} strokeWidth={on ? 2.5 : 1} />
                        <text x={x + cw - 10} y={y + rowH / 2} dy="0.36em" textAnchor="end" fontSize={narrow ? 13 : 15} fontWeight={r === 0 || on ? 700 : 500} fill={r === 0 ? KOLORY[si] : on ? P.accent : P.text} pointerEvents="none">
                          {r === 0 ? s.nazwa : zl(s.v[r - 1]!)}
                        </text>
                      </g>
                    );
                  })}
                </g>
              );
            })}
          </g>
        </SvgPart>
      )}
      {tabela && selR >= 0 && (
        <SvgPart id="komorka" anchor={[12 + tabW - 4, 12 + (selR + 1) * rowH + rowH / 2]}>
          <rect x={12} y={12 + (selR + 1) * rowH} width={tabW} height={rowH} fill="none" stroke={P.accent} strokeOpacity={0.5} strokeDasharray="4 4" pointerEvents="none" />
        </SvgPart>
      )}

      {/* ── oś pionowa ── */}
      <SvgPart id="os" anchor={[cx0 - 30, cTop - 20]}>
        <g fontFamily={FONT} pointerEvents="none">
          {ticks.map((t) => (
            <g key={t}>
              <line x1={cx0} y1={Y(t)} x2={cx1} y2={Y(t)} stroke={P.text} strokeOpacity={0.08} />
              <text x={cx0 - 8} y={Y(t)} dy="0.36em" textAnchor="end" fontSize={narrow ? 12 : 13} fill={t === start && ucieta ? P.warn : P.muted} fontWeight={t === start && ucieta ? 700 : 400}>
                {fmt(t)}
              </text>
            </g>
          ))}
          <line x1={cx0} y1={cTop - 8} x2={cx0} y2={cBot} stroke={ucieta ? P.warn : P.line} strokeWidth={2} />
          <line x1={cx0} y1={cBot} x2={cx1} y2={cBot} stroke={P.line} strokeWidth={2} />
          {ucieta && <path d={`M${cx0 - 9},${cBot - 10} l6,-5 l6,5 l6,-5`} fill="none" stroke={P.warn} strokeWidth={2.4} />}
          {ucieta && !narrow && (
            <text x={cx0 + 8} y={cTop - 14} fontSize={13} fill={P.warn}>
              oś zaczyna się od {fmt(start)}, nie od 0!
            </text>
          )}
        </g>
      </SvgPart>

      {/* ── słupki ── */}
      <SvgPart id="slupek" anchor={[barX(pa, 0) + barW / 2, Y(va) - 20]}>
        {D.kat.map((k, r) => (
          <g key={k}>
            {D.serie.map((s, si) => {
              const v = s.v[r]!;
              const x = barX(r, si);
              const on = selR === r && selS === si;
              const dim = selR >= 0 && !on;
              const pair = !tabela && si === 0 && (r === pa || r === pb);
              const gone = v <= s0 + 1e-6;
              return (
                <g key={si} style={{ cursor: "pointer" }} onClick={pick(r, si)}>
                  <rect x={x - 2} y={cTop - 10} width={barW + 4} height={cBot - cTop + 10} fill="transparent" />
                  <rect
                    x={x + 2}
                    y={Y(v)}
                    width={barW - 4}
                    height={Math.max(0, cBot - Y(v))}
                    rx={3}
                    fill={on ? P.accent : KOLORY[si]}
                    fillOpacity={dim ? 0.35 : on ? 0.9 : pair ? 0.85 : 0.6}
                    stroke={pair && !on ? P.text : "none"}
                    strokeOpacity={0.6}
                    strokeWidth={1.5}
                  />
                  {gone && <text x={x + barW / 2} y={cBot - 8} textAnchor="middle" fontSize={16} fontWeight={700} fill={P.warn} pointerEvents="none">?</text>}
                </g>
              );
            })}
            <text x={cx0 + groupW * (r + 0.5)} y={cBot + 20} textAnchor="middle" fontSize={fsCat} fill={selR === r ? P.accent : P.muted} fontFamily={FONT} pointerEvents="none">
              {narrow || groupW < 110 ? D.krotko[r] : D.kat[r]}
            </text>
          </g>
        ))}
      </SvgPart>

      {/* legenda serii */}
      {nS > 1 && (
        <g fontFamily={FONT} pointerEvents="none">
          {D.serie.map((s, si) => (
            <g key={si} transform={`translate(${cx0 + 10 + si * (narrow ? 120 : 150)} ${cTop - 22})`}>
              <rect x={0} y={-8} width={14} height={14} rx={3} fill={KOLORY[si]} fillOpacity={0.8} />
              <text x={20} y={0} dy="0.3em" fontSize={13} fill={P.text}>
                {s.nazwa}
              </text>
            </g>
          ))}
        </g>
      )}

      {/* odczyt wybranego słupka */}
      {selV !== undefined && (
        <SvgPart id="odczyt" anchor={[cx0 + 22, Y(selV) - 22]}>
          <g pointerEvents="none">
            <line x1={cx0} y1={Y(selV)} x2={barX(selR, selS) + barW / 2} y2={Y(selV)} stroke={P.accent} strokeWidth={2} strokeDasharray="5 4" />
            <Pill x={barX(selR, selS) + barW / 2} y={Math.max(cTop - 2, Y(selV) - 18)} text={zl(selV)} color={P.accent} size={narrow ? 13 : 15} />
          </g>
        </SvgPart>
      )}
    </SvgStage>
  );
}
