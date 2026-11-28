/**
 * Paragon do czytania (SVG, kl. IV) – lekcja „Czytamy paragon i porównujemy ceny”.
 *
 * Tryb „paragon”: paragon Stasia ze sklepu „Pod Dębem” narysowany jak prawdziwy (ząbkowane brzegi, czcionka kasy):
 * pozycje (nazwa, ilość × cena, wartość), RAZEM, rabat z karty klienta, DO ZAPŁATY, GOTÓWKA, RESZTA.
 * Klik w wiersz (albo krok przewodnika: `wiersz` – kontrolka typu choice w `controls`) podświetla go, a w ramce obok (na telefonie – pod paragonem)
 * widać, jak ta liczba powstała. Kolory jak w scenie `cena-ilosc-wartosc`: ilość – niebieski, cena – złoty,
 * wartość – akcent.
 *
 * Tryb „szacowanie”: ceny z koszyka jako paski na wspólnej podziałce złotych; „zaokrąglij” dokłada do każdej
 * ceny kawałek do pełnych złotych (w górę). Na dole suma przybliżona (z zaokrągleń) obok dokładnej i kreska budżetu.
 *
 * Tryb „opakowania”: dwa opakowania sprowadzone do tej samej ilości (1 l albo 1 kg) – w miarce 1 l / 1 kg
 * układa się tyle opakowań, ile się zmieści, i widać cenę całej miarki.
 *
 * Elementy (id → YAML `parts`):
 *   paragon     – "pozycja", "ilosc", "suma", "rabat", "reszta", "objasnienie",
 *   szacowanie  – "ceny", "zaokraglenie", "szacunek", "dokladnie", "budzet",
 *   opakowania  – "opakowanie-a", "opakowanie-b", "miarka", "werdykt".
 * Stan: tryb ("paragon" | "szacowanie" | "opakowania"),
 *   wiersz ("" | "0"–"4" – pozycja | "ilosc" | "razem" | "rabat" | "reszta"),
 *   ceny (np. '6,89;4,95;9,20;7,85'), budzet (zł), zaokraglij (bool), suma (bool – pokaż sumy),
 *   para ("soki" | "orzechy"), uloz (bool – wypełnij miarkę), werdykt (bool).
 */
import type { ReactNode } from "react";
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { FONT, P, useElementSize, viewWidth } from "./plansza";
import { useTween } from "./wspolne-2d";
import { CENA, CiwCss, DARK, ILOSC, type Ikona, MONO, type Kawalek, Towar, WARTOSC, Wzor, fit, gr, kw, zl } from "./cena-ilosc-wartosc-wspolne";

const H = 460;

const POZYCJE = [
  { nazwa: "Chleb wiejski", il: 1, j: "szt.", c: 5.6, opis: "1 chleb" },
  { nazwa: "Bułka kajzerka", il: 4, j: "szt.", c: 0.85, opis: "4 kajzerki" },
  { nazwa: "Jabłka (waga)", il: 2, j: "kg", c: 4.5, opis: "2 kg jabłek" },
  { nazwa: "Sok jabłkowy 1 l", il: 2, j: "szt.", c: 6.25, opis: "2 soki" },
  { nazwa: "Ser żółty", il: 1, j: "op.", c: 8.9, opis: "1 ser" },
];
const RABAT = 2;
const GOTOWKA = 50;

export default function Paragon() {
  const tryb = String(useSceneValue("tryb", "paragon"));
  if (tryb === "szacowanie") return <Szacowanie />;
  if (tryb === "opakowania") return <Opakowania />;
  return <Rachunek />;
}

/* ───────────────────────── tryb „paragon” ───────────────────────── */

function Rachunek() {
  const scene = useScene();
  const wierszIn = String(useSceneValue("wiersz", "") ?? "");
  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const W = viewWidth(size, H, 440, 900);
  const wide = W >= 700;
  const wybor = wierszIn;
  // klik w wiersz przestawia kontrolkę `wiersz` (musi być w `controls` osadzenia)
  const klik = (k: string) => (e: { stopPropagation: () => void }) => {
    e.stopPropagation();
    scene.setValue("wiersz", wybor === k ? "" : k);
  };

  const razem = POZYCJE.reduce((a, p) => a + Math.round(p.il * p.c * 100), 0) / 100;
  const doZaplaty = razem - RABAT;
  const reszta = GOTOWKA - doZaplaty;

  /* ── układ paragonu ── */
  const RW = wide ? Math.min(440, W * 0.54) : W - 24;
  const RX = wide ? 20 : 12;
  const fs = wide ? 16 : 18;
  const LH = wide ? 24 : 24;
  const pad = 16;
  const top = 8;
  const xl = RX + pad;
  const xr = RX + RW - pad;
  const cw = fs * 0.6; // szerokość znaku czcionki kasy
  const xp = xr - 7 * cw; // koniec kolumny ceny („×6,25”)
  const xq = xp - 5 * cw - 6; // koniec kolumny ilości
  const qLen = wide ? 6 : 1; // „4 szt.” albo „4”
  let y = top + 30;
  const hdrY = y;
  y += 20;
  const subY = y;
  y += 16;
  const sep1 = y;
  y += 26;
  const itemY = POZYCJE.map(() => {
    const v = y;
    y += LH;
    return v;
  });
  const sep2 = y - LH + 12;
  y += 8;
  const razY = y;
  y += LH;
  const rabY = y;
  y += LH;
  const zapY = y;
  y += 12;
  const sep3 = y;
  y += 26;
  const gotY = y;
  y += LH;
  const resY = y;
  y += 16;
  const RH = y - top;

  const isItem = /^[0-4]$/.test(wybor);
  const iSel = isItem ? Number(wybor) : -1;
  const hiQty = isItem || wybor === "ilosc";
  const hiVal = (i: number) => iSel === i || wybor === "razem";

  /* ── objaśnienie ── */
  let linie: Kawalek[][] = [];
  let nota = "";
  if (isItem) {
    const p = POZYCJE[iSel]!;
    const v = Math.round(p.il * p.c * 100) / 100;
    const r1: Kawalek[] = [{ s: `${p.il}`, c: ILOSC }, { s: " · " }, { s: `${kw(p.c)} zł`, c: CENA }, { s: " = " }, { s: `${kw(v)} zł`, c: WARTOSC }];
    linie = [r1];
    if (p.il > 1 && !Number.isInteger(p.c)) linie.push([{ s: `${p.il} · ${gr(p.c)} = ${gr(v)}`, c: P.muted, b: false }]);
    nota = `${p.nazwa}: ilość · cena = wartość`;
  } else if (wybor === "ilosc") {
    linie = [[{ s: "ilości – sprawdź z torbą", c: ILOSC }]];
    nota = POZYCJE.map((p) => p.opis).join(", ");
  } else if (wybor === "razem") {
    const vals = POZYCJE.map((p) => Math.round(p.il * p.c * 100) / 100);
    if (wide) {
      let acc = vals[0]!;
      linie = [];
      for (let i = 1; i < vals.length; i++) {
        const nx = Math.round((acc + vals[i]!) * 100) / 100;
        linie.push([{ s: `${kw(acc)} + ${kw(vals[i]!)} = `, c: P.text, b: false }, { s: kw(nx), c: i === vals.length - 1 ? WARTOSC : P.text }]);
        acc = nx;
      }
    } else linie = [[{ s: vals.map(kw).join(" + "), c: P.text, b: false }], [{ s: `= ${kw(razem)} zł`, c: WARTOSC }]];
    nota = "RAZEM = suma wartości wszystkich pozycji";
  } else if (wybor === "rabat") {
    linie = [[{ s: `${kw(razem)} zł − ${kw(RABAT)} zł = ` }, { s: `${kw(doZaplaty)} zł`, c: WARTOSC }]];
    nota = "rabat z karty klienta odejmujemy od sumy";
  } else if (wybor === "reszta") {
    linie = [[{ s: `${kw(GOTOWKA)} zł − ${kw(doZaplaty)} zł = ` }, { s: `${kw(reszta)} zł`, c: WARTOSC }]];
    if (wide) {
      linie.push([{ s: `od ${kw(doZaplaty)} do 38,00 to 60 gr`, c: P.muted, b: false }]);
      linie.push([{ s: "od 38,00 do 50,00 to 12 zł", c: P.muted, b: false }]);
    }
    nota = wide ? "60 gr + 12 zł = 12,60 zł reszty" : "37,40 → 38,00: 60 gr; 38,00 → 50,00: 12 zł";
  } else {
    linie = [[{ s: "Kliknij wiersz paragonu", c: P.muted, b: false }]];
    nota = "zobaczysz, skąd wzięła się ta liczba";
  }

  /* ── wiersz paragonu ── */
  const hl = (yy: number, on: boolean, h = LH) => (
    <rect className="ciw-hl" x={RX + 6} y={yy - h + 7} width={RW - 12} height={h} rx={5} fill={P.accent} fillOpacity={on ? 0.14 : 0} />
  );
  const txt = (x: number, yy: number, s: string, opts: { anchor?: "start" | "end" | "middle"; c?: string; w?: number; size?: number } = {}) => (
    <text x={x} y={yy} textAnchor={opts.anchor ?? "start"} fontSize={opts.size ?? fs} fontWeight={opts.w ?? 500} fill={opts.c ?? P.text} fontFamily={MONO} style={{ fontVariantNumeric: "tabular-nums" }}>
      {s}
    </text>
  );
  const nameMax = (xq - qLen * cw - 10 - xl) / cw;

  // ząbkowany brzeg
  const zeby = (yy: number, dir: 1 | -1) => {
    const n = Math.round(RW / 14);
    const step = RW / n;
    let d = `M${RX},${yy}`;
    for (let i = 0; i < n; i++) d += ` L${RX + step * (i + 0.5)},${yy + dir * 6} L${RX + step * (i + 1)},${yy}`;
    return d;
  };

  const PX = wide ? RX + RW + 24 : 16;
  const PW = wide ? W - PX - 16 : W - 32;
  const PY = wide ? 40 : top + RH + 14;
  const PH = wide ? H - 80 : H - PY - 4;
  const big = wide ? 22 : 20;

  return (
    <SvgStage ref={svgRef} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Paragon: razem ${kw(razem)} zł, do zapłaty ${kw(doZaplaty)} zł, reszta ${kw(reszta)} zł`}>
      <CiwCss />
      {/* papier */}
      <rect x={RX} y={top} width={RW} height={RH} fill="rgba(242,241,248,0.07)" stroke={P.faint} strokeWidth={1.2} />
      <path d={zeby(top, -1)} fill="none" stroke={P.faint} strokeWidth={1.2} />
      <path d={zeby(top + RH, 1)} fill="none" stroke={P.faint} strokeWidth={1.2} />
      {txt(RX + RW / 2, hdrY, "SKLEP „POD DĘBEM”", { anchor: "middle", w: 700, size: fs + 1 })}
      {txt(RX + RW / 2, subY, "PARAGON FISKALNY", { anchor: "middle", c: P.dim, size: fs - 2 })}
      {[sep1, sep2, sep3].map((s, i) => (
        <line key={i} x1={xl} x2={xr} y1={s} y2={s} stroke={P.faint} strokeDasharray="4 4" />
      ))}

      <SvgPart id="pozycja" anchor={[RX + RW - 4, itemY[0]! - 6]}>
        {POZYCJE.map((p, i) => {
          const v = Math.round(p.il * p.c * 100) / 100;
          const on = iSel === i;
          const nm = p.nazwa.length > nameMax ? `${p.nazwa.slice(0, Math.max(4, Math.floor(nameMax) - 1))}.` : p.nazwa;
          return (
            <g key={i} className="ciw-row" onClick={klik(String(i))} role="button" aria-label={`${p.nazwa}: ${p.il} ${p.j} po ${kw(p.c)} zł`}>
              {hl(itemY[i]!, on)}
              {txt(xl, itemY[i]!, nm, { c: on ? P.text : P.muted })}
              {txt(xq, itemY[i]!, `${p.il}${wide ? ` ${p.j}` : ""}`, { anchor: "end", c: hiQty && (on || wybor === "ilosc") ? ILOSC : P.text, w: hiQty && (on || wybor === "ilosc") ? 700 : 500 })}
              {txt(xp, itemY[i]!, `×${kw(p.c)}`, { anchor: "end", c: on ? CENA : P.text, w: on ? 700 : 500 })}
              {txt(xr, itemY[i]!, kw(v), { anchor: "end", c: hiVal(i) ? WARTOSC : P.text, w: hiVal(i) ? 700 : 500 })}
            </g>
          );
        })}
      </SvgPart>
      <SvgPart id="ilosc" anchor={[xq - (qLen * cw) / 2, sep1 + 2]}>
        <g className="ciw-row" onClick={klik("ilosc")} role="button" aria-label="Ilości towarów">
          <rect x={xq - qLen * cw - 6} y={sep1 + 3} width={qLen * cw + 12} height={itemY[4]! - sep1 + 6} rx={6} fill={ILOSC} fillOpacity={wybor === "ilosc" ? 0.14 : 0} stroke={wybor === "ilosc" ? ILOSC : "none"} strokeWidth={1.4} />
        </g>
      </SvgPart>

      <SvgPart id="suma" anchor={[xl - 2, razY - 6]}>
        <g className="ciw-row" onClick={klik("razem")} role="button" aria-label="Razem">
          {hl(razY, wybor === "razem" || wybor === "rabat")}
          {txt(xl, razY, "RAZEM", { w: 700 })}
          {txt(xr, razY, kw(razem), { anchor: "end", w: 700, c: wybor === "razem" ? WARTOSC : P.text })}
        </g>
      </SvgPart>
      <SvgPart id="rabat" anchor={[xl - 2, rabY + 6]}>
        <g className="ciw-row" onClick={klik("rabat")} role="button" aria-label="Rabat i do zapłaty">
          {hl(rabY, wybor === "rabat")}
          {hl(zapY, wybor === "rabat" || wybor === "reszta")}
          {txt(xl, rabY, wide ? "Rabat (karta klienta)" : "Rabat (karta)", { c: P.muted })}
          {txt(xr, rabY, `−${kw(RABAT)}`, { anchor: "end", c: P.muted })}
          {txt(xl, zapY, "DO ZAPŁATY", { w: 700 })}
          {txt(xr, zapY, kw(doZaplaty), { anchor: "end", w: 700, c: wybor === "rabat" ? WARTOSC : P.text })}
        </g>
      </SvgPart>
      <SvgPart id="reszta" anchor={[xl - 2, resY - 6]}>
        <g className="ciw-row" onClick={klik("reszta")} role="button" aria-label="Gotówka i reszta">
          {hl(gotY, wybor === "reszta")}
          {hl(resY, wybor === "reszta")}
          {txt(xl, gotY, "GOTÓWKA")}
          {txt(xr, gotY, kw(GOTOWKA), { anchor: "end" })}
          {txt(xl, resY, "RESZTA", { w: 700 })}
          {txt(xr, resY, kw(reszta), { anchor: "end", w: 700, c: wybor === "reszta" ? WARTOSC : P.text })}
        </g>
      </SvgPart>

      {/* objaśnienie */}
      <SvgPart id="objasnienie" anchor={[PX + PW - 12, PY + 4]}>
        <rect x={PX} y={PY} width={PW} height={PH} rx={12} fill={P.panel} stroke={P.faint} />
        {wide ? (
          <g>
            {linie.map((l, i) => (
              <Wzor key={i} parts={l} x={PX + 18} y={PY + 46 + i * (big + 16)} fs={big} maxW={PW - 36} anchor="start" />
            ))}
            <text x={PX + 18} y={PY + PH - 22} fontSize={fit(nota, PW - 36, 16)} fill={P.muted} fontFamily={FONT}>
              {nota}
            </text>
          </g>
        ) : (
          <g>
            {linie.slice(0, 2).map((l, i) => (
              <Wzor key={i} parts={l} x={W / 2} y={PY + 28 + i * 25} fs={i === 0 ? big : 18} maxW={PW - 24} />
            ))}
            <text x={W / 2} y={PY + PH - 12} textAnchor="middle" fontSize={fit(nota, PW - 24, 17)} fill={P.muted} fontFamily={FONT}>
              {nota}
            </text>
          </g>
        )}
      </SvgPart>
    </SvgStage>
  );
}

/* ───────────────────────── tryb „szacowanie” ───────────────────────── */

const parseCeny = (s: string) =>
  s
    .split(/[;|]/)
    .map((x) => Number(x.trim().replace(",", ".")))
    .filter((x) => Number.isFinite(x) && x > 0)
    .slice(0, 5);

function Szacowanie() {
  const scene = useScene();
  const ceny = parseCeny(String(useSceneValue("ceny", "6,89;4,95;9,20;7,85")));
  const budzet = Number(useSceneValue("budzet", 30)) || 30;
  const zaokr = !!useSceneValue("zaokraglij", false);
  const suma = !!useSceneValue("suma", false);
  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const W = viewWidth(size, H, 440, 900);
  const [t] = useTween([zaokr ? 1 : 0], 5, scene.motion > 0);

  const gora = ceny.map((c) => Math.ceil(c - 1e-9));
  const sDok = Math.round(ceny.reduce((a, b) => a + b, 0) * 100) / 100;
  const sSzac = gora.reduce((a, b) => a + b, 0);

  const m = 20;
  const labW = 150;
  // lewa kolumna: cena i jej zaokrąglenie („6,89 zł → 7”)
  const x0 = m + labW;
  const maxC = Math.max(...gora, 1);
  const u = (W - m - x0) / maxC;
  const rowH = Math.min(52, 230 / ceny.length);
  const y0 = 64;

  // sumy
  const sMax = Math.max(budzet, sSzac) * 1.06;
  const su = (W - 2 * m) / sMax;
  const syA = 318;
  const syB = 384;
  const bh = 24;

  const wynik = sSzac <= budzet ? `${sSzac} zł ≤ ${budzet} zł – na pewno wystarczy` : `${sSzac} zł > ${budzet} zł – może nie wystarczyć`;

  return (
    <SvgStage ref={svgRef} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Szacowanie: ${gora.join(" + ")} = ${sSzac} zł, dokładnie ${kw(sDok)} zł`}>
      <CiwCss />
      <text x={W / 2} y={30} textAnchor="middle" fontSize={19} fontWeight={600} fill={P.text} fontFamily={FONT}>
        W portfelu {budzet} zł. Czy wystarczy?
      </text>

      <SvgPart id="ceny" anchor={[m + 4, y0 + 6]}>
        {ceny.map((c, i) => {
          const y = y0 + i * rowH + rowH / 2;
          return (
            <g key={i}>
              <text x={m} y={y + 7} fontSize={19} fontWeight={600} fill={P.text} fontFamily={FONT} style={{ fontVariantNumeric: "tabular-nums" }}>
                {zl(c, true)}
              </text>
              <rect x={x0} y={y - 11} width={c * u} height={22} rx={4} fill={CENA} fillOpacity={0.75} />
            </g>
          );
        })}
        {/* podziałka pełnych złotych */}
        {Array.from({ length: maxC + 1 }, (_, k) => (
          <g key={k}>
            <line x1={x0 + k * u} x2={x0 + k * u} y1={y0 - 4} y2={y0 + ceny.length * rowH} stroke={P.grid} strokeWidth={1.5} />
            {(u >= 26 || k % 2 === 0) && (
              <text x={x0 + k * u} y={y0 - 8} textAnchor="middle" fontSize={17} fill={P.dim} fontFamily={FONT}>
                {k}
              </text>
            )}
          </g>
        ))}
      </SvgPart>

      <SvgPart id="zaokraglenie" anchor={[m + labW - 6, y0 + rowH / 2 - 16]}>
        {ceny.map((c, i) => {
          const y = y0 + i * rowH + rowH / 2;
          return (
            <g key={i} opacity={t!}>
              <rect x={x0 + c * u} y={y - 11} width={Math.max(0, (gora[i]! - c) * u * t!)} height={22} rx={3} fill={WARTOSC} fillOpacity={0.3} stroke={WARTOSC} strokeWidth={1.4} strokeDasharray="4 3" />
              <text x={m + 86} y={y + 7} fontSize={19} fontWeight={700} fill={WARTOSC} fontFamily={FONT}>
                → {gora[i]}
              </text>
            </g>
          );
        })}
      </SvgPart>

      {/* sumy */}
      <g opacity={suma ? 1 : 0.18}>
        <SvgPart id="szacunek" anchor={[m + sSzac * su + 14, syA + bh / 2]}>
          <Wzor parts={[{ s: "szacunek: ", c: P.muted, b: false }, { s: `${gora.join(" + ")} = ${sSzac} zł`, c: WARTOSC }]} x={m} y={syA - 10} fs={19} maxW={W - 2 * m} anchor="start" />
          <rect x={m} y={syA} width={sSzac * su} height={bh} rx={4} fill={WARTOSC} fillOpacity={0.3} stroke={WARTOSC} strokeWidth={1.4} strokeDasharray="4 3" />
          {gora.reduce<ReactNode[]>((acc, g, i) => {
            const st = gora.slice(0, i).reduce((a, b) => a + b, 0);
            acc.push(<line key={i} x1={m + (st + g) * su} x2={m + (st + g) * su} y1={syA} y2={syA + bh} stroke={DARK} strokeWidth={1.4} />);
            return acc;
          }, [])}
        </SvgPart>
        <SvgPart id="dokladnie" anchor={[m + sDok * su + 14, syB + bh / 2]}>
          <Wzor parts={[{ s: "dokładnie: ", c: P.muted, b: false }, { s: zl(sDok, true), c: CENA }]} x={m} y={syB - 10} fs={19} maxW={W - 2 * m} anchor="start" />
          <rect x={m} y={syB} width={sDok * su} height={bh} rx={4} fill={CENA} fillOpacity={0.75} />
          {ceny.map((c, i) => {
            const st = ceny.slice(0, i + 1).reduce((a, b) => a + b, 0);
            return <line key={i} x1={m + st * su} x2={m + st * su} y1={syB} y2={syB + bh} stroke={DARK} strokeWidth={1.4} />;
          })}
        </SvgPart>
      </g>
      <SvgPart id="budzet" anchor={[m + budzet * su - 14, syA - 30]}>
        <line x1={m + budzet * su} x2={m + budzet * su} y1={syA - 34} y2={syB + bh + 8} stroke={P.text} strokeWidth={2.2} strokeDasharray="6 4" />
        <text x={m + budzet * su - 6} y={syA - 36} textAnchor="end" fontSize={16} fontWeight={700} fill={P.text} fontFamily={FONT} opacity={suma ? 0 : 1}>
          {budzet} zł
        </text>
        <text x={W / 2} y={H - 14} textAnchor="middle" fontSize={fit(wynik, W - 2 * m, 19)} fontWeight={700} fill={sSzac <= budzet ? WARTOSC : P.warn} fontFamily={FONT} opacity={suma && zaokr ? 1 : 0}>
          {wynik}
        </text>
      </SvgPart>
    </SvgStage>
  );
}

/* ───────────────────────── tryb „opakowania” ───────────────────────── */

interface Opak {
  tytul: string;
  ile: number; // ml albo g w jednym opakowaniu
  cena: number;
  ikona: Ikona;
}
const PARY: Record<string, { a: Opak; b: Opak; jedn: string; miarka: string; werdykt: string; grosze: boolean }> = {
  soki: {
    a: { tytul: "mały kartonik: 250 ml za 3,00 zł", ile: 250, cena: 3, ikona: "kartonik" },
    b: { tytul: "duży karton: 1 l za 7,20 zł", ile: 1000, cena: 7.2, ikona: "karton" },
    jedn: "ml",
    miarka: "1 l",
    werdykt: "duży karton tańszy o 4,80 zł na litrze",
    grosze: true,
  },
  orzechy: {
    a: { tytul: "paczka 200 g za 10 zł", ile: 200, cena: 10, ikona: "orzechy" },
    b: { tytul: "paczka 250 g za 12 zł", ile: 250, cena: 12, ikona: "orzechy" },
    jedn: "g",
    miarka: "1 kg",
    werdykt: "druga paczka tańsza o 2 zł na kilogramie",
    grosze: false,
  },
};

function Opakowania() {
  const scene = useScene();
  const para = PARY[String(useSceneValue("para", "soki"))] ?? PARY.soki!;
  const uloz = !!useSceneValue("uloz", false);
  const werdykt = !!useSceneValue("werdykt", false) && uloz;
  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const W = viewWidth(size, H, 440, 900);
  const sel = scene.active ?? scene.focus;
  const g = para.grosze;
  const m = 22;
  const CW = W - 2 * m;

  const kawalki = (o: Opak) => Math.round(1000 / o.ile);
  const zaMiarke = (o: Opak) => Math.round(kawalki(o) * o.cena * 100) / 100;
  const ta = zaMiarke(para.a);
  const tb = zaMiarke(para.b);

  const rzad = (o: Opak, y0: number, id: "opakowanie-a" | "opakowanie-b", lepszy: boolean) => {
    const k = kawalki(o);
    const bw = (o.ile / 1000) * CW;
    const barY = y0 + 100;
    const barH = 34;
    const iconS = Math.min(52, bw * 0.7);
    const wz: Kawalek[] =
      k > 1
        ? [{ s: `${k}`, c: ILOSC }, { s: " · " }, { s: zl(o.cena, g), c: CENA }, { s: " = " }, { s: zl(zaMiarke(o), g), c: werdykt && !lepszy ? P.muted : WARTOSC }, { s: ` za ${para.miarka}`, c: P.muted, b: false }]
        : [{ s: `${zl(o.cena, g)}`, c: werdykt && !lepszy ? P.muted : WARTOSC }, { s: ` za ${para.miarka}`, c: P.muted, b: false }];
    return (
      <SvgPart id={id} anchor={[m + 8, y0 + 20]}>
        <text x={m + 28} y={y0 + 26} fontSize={fit(o.tytul, CW - 80, 19)} fontWeight={600} fill={P.text} fontFamily={FONT}>
          {o.tytul}
        </text>
        {Array.from({ length: k }, (_, i) => {
          const widac = i === 0 || uloz;
          return (
            <g key={i} className="ciw-mv" style={{ opacity: widac ? 1 : 0, transitionDelay: uloz ? `${i * 120}ms` : "0ms" }}>
              <g transform={`translate(${m + bw * (i + 0.5)} ${barY - 6})`}>
                <Towar ikona={o.ikona} s={iconS} />
              </g>
              <rect x={m + bw * i} y={barY} width={bw} height={barH} rx={4} fill={CENA} fillOpacity={i % 2 ? 0.7 : 0.88} stroke={DARK} strokeWidth={1.6} />
              <text x={m + bw * (i + 0.5)} y={barY + 23} textAnchor="middle" fontSize={fit(zl(o.cena, g), bw - 6, 17)} fontWeight={700} fill={DARK} fontFamily={FONT}>
                {zl(o.cena, g)}
              </text>
            </g>
          );
        })}
        {/* podziałka pod miarką */}
        {Array.from({ length: k + 1 }, (_, i) => (
          <text key={i} x={m + bw * i} y={barY + barH + 20} textAnchor={i === 0 ? "start" : i === k ? "end" : "middle"} fontSize={16} fill={P.dim} fontFamily={FONT}>
            {i === k ? `${o.ile * i} ${para.jedn}` : i === 0 ? "0" : `${o.ile * i}`}
          </text>
        ))}
        <g opacity={uloz ? 1 : 0}>
          <Wzor parts={wz} x={m} y={barY + barH + 50} fs={20} maxW={CW} anchor="start" />
        </g>
      </SvgPart>
    );
  };

  const yA = 4;
  const yB = 212;
  return (
    <SvgStage ref={svgRef} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`${para.a.tytul} albo ${para.b.tytul}: za ${para.miarka} ${zl(ta, g)} i ${zl(tb, g)}`}>
      <CiwCss />
      {/* miarki 1 l / 1 kg */}
      <SvgPart id="miarka" anchor={[W - m - 4, yA + 100 - 10]}>
        {[yA, yB].map((y0) => (
          <g key={y0}>
            <rect x={m} y={y0 + 100} width={CW} height={34} rx={4} fill="rgba(242,241,248,0.04)" stroke={sel === "miarka" ? P.text : P.faint} strokeWidth={sel === "miarka" ? 2.2 : 1.4} strokeDasharray="6 4" />
            <text x={W - m} y={y0 + 26} textAnchor="end" fontSize={16} fontWeight={700} fill={P.muted} fontFamily={FONT} opacity={0.9}>
              {para.miarka}
            </text>
          </g>
        ))}
      </SvgPart>
      {rzad(para.a, yA, "opakowanie-a", ta < tb)}
      <line x1={m} x2={W - m} y1={yB - 6} y2={yB - 6} stroke={P.grid} strokeWidth={2} />
      {rzad(para.b, yB, "opakowanie-b", tb < ta)}
      <SvgPart id="werdykt" anchor={[W - m - 10, H - 26]}>
        <text x={W / 2} y={H - 12} textAnchor="middle" fontSize={fit(para.werdykt, CW - 30, 20)} fontWeight={700} fill={WARTOSC} fontFamily={FONT} opacity={werdykt ? 1 : 0}>
          {para.werdykt}
        </text>
      </SvgPart>
    </SvgStage>
  );
}
