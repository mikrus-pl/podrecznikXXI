// zespół: msp
/**
 * Diagram kołowy krok po kroku: od tabeli liczebności przez procenty do kątów środkowych i wycinków (SVG, kl. VII).
 *
 * Dane: `nazwy` i `wartosci` (napisy z przecinkami, np. "pieszo,rowerem,autobusem,samochodem" i "12,6,9,3") albo
 * gotowy zestaw `dane` ("dojazd" – domyślny, "czas" – jak uczniowie spędzają wolne popołudnie).
 * Etapy (`etap`):
 *   0 – tabela liczebności i puste koło,
 *   1 – kolumna procentów: liczebność : suma · 100%,
 *   2 – kolumna kątów środkowych: procent · 360°,
 *   3 – wycinki rysowane po kolei od godziny 12 zgodnie z ruchem wskazówek zegara (`ile` – ile już narysowano);
 *       przy ostatnio narysowanym wycinku „kątomierz” (podziałka co 10°) i łuk z miarą kąta.
 * Kąty zaokrągla się do pełnych stopni tak, żeby suma wyszła dokładnie 360° (wtedy przy kącie stoi „≈”).
 * W tabeli przyciski „−” i „+” zmieniają liczebności (lokalnie – wracają przy zmianie kroku), a klik w wiersz albo
 * wycinek pokazuje u góry rachunek dla tej kategorii.
 *
 * Elementy (id → YAML `parts`): "kolo", "tabela", "procenty", "katy", "katomierz", "rachunek".
 * Stan (`params` / `state` / `controls`): dane, nazwy, wartosci, etap (0–3, domyślnie 3), ile (0–liczba kategorii),
 *   wybrany (numer kategorii od 1; domyślnie ostatnio narysowana), edycja (bool, domyślnie true – przyciski −/+),
 *   jednostka (np. "osób" – podpis sumy).
 */
import { useEffect, useState } from "react";
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { FONT, P, liczba, useElementSize, viewWidth } from "./plansza";
import { K, arcPath, polar, roundSum, sectorPath } from "./katy-wspolne";

const H = 460;
const KOLORY = [P.x, P.y, K.c, K.d, P.warn, "#c9c7dc"];
const ZESTAWY: Record<string, { nazwy: string[]; wartosci: number[] }> = {
  dojazd: { nazwy: ["pieszo", "rowerem", "autobusem", "samochodem"], wartosci: [12, 6, 9, 3] },
  czas: { nazwy: ["sport", "nauka", "spotkania", "ekran", "czytanie"], wartosci: [9, 6, 5, 12, 4] },
};

/** Kąt „zegarowy” (0 = godzina 12, rośnie zgodnie z ruchem wskazówek) → kąt matematyczny dla `polar`. */
const zeg = (a: number) => 90 - a;

export default function DiagramKolowy() {
  const scene = useScene();
  const daneRaw = String(useSceneValue("dane", "dojazd"));
  const nazwyRaw = String(useSceneValue("nazwy", ""));
  const wartRaw = String(useSceneValue("wartosci", ""));
  const etap = Math.round(Math.min(3, Math.max(0, Number(useSceneValue("etap", 3)) || 0)));
  const ileRaw = Number(useSceneValue("ile", 99));
  const wybranyRaw = Number(useSceneValue("wybrany", 0));
  const edycja = useSceneValue<boolean>("edycja", true) !== false;
  const jednostka = String(useSceneValue("jednostka", ""));
  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const W = viewWidth(size, H, 430, 900);
  const narrow = W < 760; // obok siebie koło i tabela mieszczą się dopiero od tej szerokości
  const fs = narrow ? 17 : 16;

  const zestaw = ZESTAWY[daneRaw] ?? ZESTAWY.dojazd!;
  const nazwyIn = nazwyRaw ? nazwyRaw.split(",").map((s) => s.trim()) : zestaw.nazwy;
  const wartIn = wartRaw
    ? wartRaw.split(",").map((s) => Math.max(0, Math.round(Number(s.trim().replace(",", ".")) || 0)))
    : zestaw.wartosci;
  const n = Math.min(6, Math.min(nazwyIn.length, wartIn.length));
  const nazwy = nazwyIn.slice(0, n);

  // liczebności zmienione przyciskami – lokalnie
  const [lok, setLok] = useState<number[] | null>(null);
  const [wyb, setWyb] = useState<number | null>(null);
  const kluczDanych = `${daneRaw}|${nazwyRaw}|${wartRaw}`;
  useEffect(() => {
    setLok(null);
    setWyb(null);
  }, [scene.step, kluczDanych]);
  const wart = (lok ?? wartIn).slice(0, n);
  const suma = wart.reduce((s, v) => s + v, 0);
  const proc = wart.map((v) => (suma ? (v / suma) * 100 : 0));
  const katyD = proc.map((p) => (p * 360) / 100);
  const katy = suma ? roundSum(katyD, 360) : wart.map(() => 0);
  const ile = etap >= 3 ? Math.round(Math.min(n, Math.max(0, Number.isFinite(ileRaw) ? ileRaw : n))) : 0;
  const domyslny = Number.isFinite(wybranyRaw) && wybranyRaw >= 1 && wybranyRaw <= n ? wybranyRaw - 1 : etap >= 3 && ile > 0 ? ile - 1 : 0;
  const akt = wyb ?? domyslny;

  /* ── układ ── */
  const r = narrow ? 76 : 120;
  const C = narrow ? { x: W / 2, y: 100 + r } : { x: Math.max(r + 40, W * 0.22), y: 100 + r };
  const tx0 = narrow ? 14 : C.x + r + 50;
  const tx1 = W - 14;
  const ty0 = narrow ? C.y + r + 38 : 96;
  const rowH = narrow ? 28 : 46;
  // przyciski −/+ tylko tam, gdzie zmieszczą się w wygodnym rozmiarze
  const przyciski = edycja && !narrow;
  const tw = tx1 - tx0;
  // kolumny tabeli
  const colNazwa = tx0 + 34;
  const colLicz = tx0 + tw * (narrow ? 0.5 : 0.46);
  const colProc = tx0 + tw * (narrow ? 0.76 : 0.76);
  const colKat = tx1 - 8;

  /* ── wycinki ── */
  const starty: number[] = [];
  katy.reduce((acc, k, i) => {
    starty[i] = acc;
    return acc + k;
  }, 0);

  const zmien = (i: number, d: number) => {
    const nowe = [...wart];
    nowe[i] = Math.max(0, Math.min(99, nowe[i]! + d));
    setLok(nowe);
    setWyb(i);
  };

  // procent „dokładny”, gdy da się go zapisać z co najwyżej jednym miejscem po przecinku
  const dokladny = (p: number) => Math.abs(p * 10 - Math.round(p * 10)) < 1e-9;
  const pTxt = (p: number) => `${dokladny(p) ? "" : "≈"}${liczba(p, 1)}%`;
  const rach = (() => {
    if (!n || suma === 0) return { l1: "brak danych", l2: "" };
    const i = Math.min(akt, n - 1);
    const p = proc[i]!;
    const okr = Math.abs(katyD[i]! - katy[i]!) > 1e-6;
    if (etap === 0) return { l1: `razem: ${suma}${jednostka ? ` ${jednostka}` : ""}`, l2: "całe koło to wszystkie odpowiedzi" };
    if (etap === 1)
      return { l1: `${nazwy[i]}: ${wart[i]} : ${suma} ${dokladny(p) ? "=" : "≈"} ${liczba(p, 1)}%`, l2: "jaką częścią całości jest ta kategoria" };
    // gdy procent jest zaokrąglony, kąt liczymy z ułamka liczebność / suma – bez straty dokładności
    const mnoznik = dokladny(p) ? `${liczba(p, 1)}%` : `${wart[i]}/${suma}`;
    return {
      l1: `${nazwy[i]}: ${mnoznik} · 360° ${okr ? "≈" : "="} ${katy[i]}°`,
      l2: okr ? `dokładnie ${liczba(katyD[i]!, 1)}° – zaokrąglamy do pełnych stopni` : `${wart[i]} z ${suma} to ${pTxt(p)} koła`,
    };
  })();

  const ost = ile - 1; // ostatnio narysowany wycinek
  const kolor = (i: number) => KOLORY[i % KOLORY.length]!;

  return (
    <SvgStage ref={svgRef} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Diagram kołowy: ${nazwy.map((s, i) => `${s} ${katy[i]}°`).join(", ")}`} fontFamily={FONT}>
      {/* rachunek u góry */}
      {/* rachunek: tekst poza elementem sceny, żeby nie przygasał przy innym fokusie */}
      <SvgPart id="rachunek" anchor={[narrow ? 22 : 40, 30]}>
        <rect x={12} y={10} width={W - 24} height={60} rx={10} fill="transparent" />
      </SvgPart>
      <g pointerEvents="none">
        <g>
          <text x={W / 2} y={34} textAnchor="middle" fontSize={Math.min(narrow ? 21 : 22, (W - 30) / (rach.l1.length * 0.56))} fontWeight={700} fill={P.text}>
            {rach.l1}
          </text>
          <text x={W / 2} y={narrow ? 56 : 60} textAnchor="middle" fontSize={Math.min(fs - 1, (W - 30) / Math.max(1, rach.l2.length * 0.5))} fill={P.muted}>
            {rach.l2}
          </text>
        </g>
      </g>

      {/* koło i wycinki */}
      <SvgPart id="kolo" anchor={[C.x - r * 0.72, C.y - r * 0.72]}>
        <circle cx={C.x} cy={C.y} r={r} fill="rgba(242,241,248,0.04)" stroke={P.line} strokeWidth={2} />
        <circle cx={C.x} cy={C.y} r={3.5} fill={P.text} />
        {etap >= 3 && <line x1={C.x} y1={C.y} x2={C.x} y2={C.y - r} stroke={P.text} strokeWidth={2} pointerEvents="none" />}
        {Array.from({ length: ile }, (_, i) => {
          const a0 = starty[i]!;
          const a1 = a0 + katy[i]!;
          const mid = (a0 + a1) / 2;
          const wSrodku = katy[i]! >= 24;
          const lp = polar(C, wSrodku ? r * 0.62 : r + 22, zeg(mid));
          return (
            <g
              key={i}
              style={{ cursor: "pointer" }}
              onClick={(e) => {
                e.stopPropagation();
                setWyb(i);
              }}
            >
              {katy[i]! > 0 && (
                <path d={sectorPath(C, r, zeg(a1), zeg(a0))} fill={kolor(i)} fillOpacity={i === akt ? 0.85 : 0.55} stroke={i === akt ? P.accent : "#0b0a17"} strokeWidth={i === akt ? 3 : 1.5} />
              )}
              {katy[i]! > 0 && (
                <text x={lp.x} y={lp.y} textAnchor="middle" dy="0.35em" fontSize={fs - 1} fontWeight={700} fill={wSrodku ? "#0b0a17" : kolor(i)} pointerEvents="none">
                  {`${liczba(proc[i]!, 0)}%`}
                </text>
              )}
            </g>
          );
        })}
      </SvgPart>

      {/* kątomierz przy ostatnio narysowanym wycinku */}
      {etap >= 3 && ost >= 0 && katy[ost]! > 0 && (
        <SvgPart id="katomierz" anchor={[polar(C, r + 34, zeg(starty[ost]! + katy[ost]! / 2)).x, polar(C, r + 34, zeg(starty[ost]! + katy[ost]! / 2)).y]}>
          <g pointerEvents="none">
            {Array.from({ length: 36 }, (_, k) => {
              const a = k * 10;
              const p0 = polar(C, r + 3, zeg(a));
              const p1 = polar(C, r + (k % 3 === 0 ? 13 : 8), zeg(a));
              return <line key={k} x1={p0.x} y1={p0.y} x2={p1.x} y2={p1.y} stroke={P.faint} strokeWidth={k % 9 === 0 ? 2 : 1.2} />;
            })}
            <path d={arcPath(C, r + 17, zeg(starty[ost]! + katy[ost]!), zeg(starty[ost]!))} fill="none" stroke={P.accent} strokeWidth={3} />
            {(() => {
              const p = polar(C, r + 32, zeg(starty[ost]! + katy[ost]! / 2));
              return (
                <text x={p.x} y={p.y} textAnchor="middle" dy="0.35em" fontSize={fs} fontWeight={700} fill={P.accent} stroke="#0b0a17" strokeWidth={4} paintOrder="stroke">
                  {`${katy[ost]}°`}
                </text>
              );
            })()}
          </g>
        </SvgPart>
      )}

      {/* tabela */}
      <SvgPart id="tabela" anchor={[tx0 + 10, ty0 - 30]}>
        <g pointerEvents="none" fontSize={fs - 2} fill={P.muted}>
          <text x={colNazwa} y={ty0 - 14}>
            kategoria
          </text>
          <text x={colLicz} y={ty0 - 14} textAnchor="middle">
            liczba
          </text>
        </g>
        {nazwy.map((nz, i) => {
          const y = ty0 + i * rowH;
          const on = i === akt;
          return (
            <g key={i}>
              <rect
                x={tx0}
                y={y}
                width={tw}
                height={rowH - 6}
                rx={8}
                fill={on ? "rgba(200,242,87,0.10)" : "rgba(242,241,248,0.03)"}
                stroke={on ? P.accent : "none"}
                strokeWidth={1.5}
                style={{ cursor: "pointer" }}
                onClick={(e) => {
                  e.stopPropagation();
                  setWyb(i);
                }}
              />
              <rect x={tx0 + 10} y={y + (rowH - 6) / 2 - 8} width={16} height={16} rx={4} fill={kolor(i)} pointerEvents="none" />
              <text x={colNazwa} y={y + (rowH - 6) / 2 + 6} fontSize={fs} fill={P.text} pointerEvents="none">
                {nz}
              </text>
              <text x={colLicz} y={y + (rowH - 6) / 2 + 6} textAnchor="middle" fontSize={fs} fontWeight={700} fill={P.text} pointerEvents="none">
                {wart[i]}
              </text>
              {przyciski &&
                [-1, 1].map((d) => {
                  const bx = colLicz + d * 40;
                  return (
                    <g
                      key={d}
                      role="button"
                      aria-label={`${d < 0 ? "Zmniejsz" : "Zwiększ"}: ${nz}`}
                      style={{ cursor: "pointer" }}
                      onClick={(e) => {
                        e.stopPropagation();
                        zmien(i, d);
                      }}
                    >
                      <circle cx={bx} cy={y + (rowH - 6) / 2} r={17} fill="rgba(242,241,248,0.07)" stroke={P.faint} />
                      <text x={bx} y={y + (rowH - 6) / 2 + 6} textAnchor="middle" fontSize={fs + 2} fill={P.muted} pointerEvents="none">
                        {d < 0 ? "−" : "+"}
                      </text>
                    </g>
                  );
                })}
            </g>
          );
        })}
        <text x={colNazwa} y={ty0 + n * rowH + 16} fontSize={fs - 1} fontWeight={700} fill={P.muted} pointerEvents="none">
          razem
        </text>
        <text x={colLicz} y={ty0 + n * rowH + 16} textAnchor="middle" fontSize={fs - 1} fontWeight={700} fill={P.text} pointerEvents="none">
          {suma}
        </text>
      </SvgPart>

      <SvgPart id="procenty" anchor={[colProc - 2, ty0 - 34]}>
        <g pointerEvents="none" opacity={etap >= 1 ? 1 : 0} style={{ transition: "opacity .4s" }}>
          <text x={colProc} y={ty0 - 14} textAnchor="end" fontSize={fs - 2} fill={P.muted}>
            procent
          </text>
          {proc.map((p, i) => (
            <text key={i} x={colProc} y={ty0 + i * rowH + (rowH - 6) / 2 + 6} textAnchor="end" fontSize={fs} fill={P.text}>
              {pTxt(p)}
            </text>
          ))}
          <text x={colProc} y={ty0 + n * rowH + 16} textAnchor="end" fontSize={fs - 1} fontWeight={700} fill={P.text}>
            100%
          </text>
        </g>
      </SvgPart>

      <SvgPart id="katy" anchor={[colKat - 10, ty0 - 34]}>
        <g pointerEvents="none" opacity={etap >= 2 ? 1 : 0} style={{ transition: "opacity .4s" }}>
          <text x={colKat} y={ty0 - 14} textAnchor="end" fontSize={fs - 2} fill={P.muted}>
            kąt
          </text>
          {katy.map((k, i) => (
            <text key={i} x={colKat} y={ty0 + i * rowH + (rowH - 6) / 2 + 6} textAnchor="end" fontSize={fs} fontWeight={700} fill={etap >= 3 && i < ile ? kolor(i) : P.text}>
              {`${Math.abs(katyD[i]! - k) > 1e-6 ? "≈" : ""}${k}°`}
            </text>
          ))}
          <text x={colKat} y={ty0 + n * rowH + 16} textAnchor="end" fontSize={fs - 1} fontWeight={700} fill={P.text}>
            360°
          </text>
        </g>
      </SvgPart>
    </SvgStage>
  );
}
