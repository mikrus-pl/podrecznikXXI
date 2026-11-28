/**
 * Od surowych odpowiedzi do diagramu (SVG) – przykład klasy IVa „jak docierasz do szkoły?” (25 karteczek).
 *
 * U góry 25 karteczek z literami (P – pieszo, R – rower lub hulajnoga, A – autobus lub tramwaj, S – samochód)
 * w kolejności z lekcji. Przycisk „następna odpowiedź” (albo suwak `n`) czyta kolejną karteczkę: w tabeli
 * liczebności przy jej kategorii przybywa kreska, co piąta kreska przekreśla cztery poprzednie („płotek”),
 * obok rośnie liczba, a słupek diagramu rośnie razem z kreskami. Najnowsza kreska, karteczka i słupek – akcent.
 * Przełącznik `plotki` = false rysuje te same kreski bez grupowania (do porównania, co łatwiej policzyć).
 * Pod spodem kontrola sumy: suma głosów z tabeli i liczba przeczytanych karteczek. Uczeń może kliknąć wiersz
 * tabeli albo słupek, żeby dołożyć głos „bez karteczki” – kontrola sumy od razu pokazuje niezgodność.
 *
 * Elementy (id → YAML `parts`): "karteczki", "tabela", "plotek", "liczba", "diagram", "suma", "przyciski".
 * Stan: n (0–25 – ile karteczek przeczytano), plotki (bool, domyślnie true), wskaz ("plotek" – obwódka wokół
 * pierwszego pełnego płotka). Głosy dołożone kliknięciem są lokalne
 * i znikają przy zmianie kroku albo „od nowa”.
 */
import { useEffect, useState, type ReactElement } from "react";
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { FONT, P, useElementSize, viewWidth } from "./plansza";
import { useTween } from "./wspolne-2d";

const H = 460;

const KATEGORIE = [
  { id: "P", krotko: "pieszo", dlugo: "Pieszo" },
  { id: "R", krotko: "rower", dlugo: "Rower lub hulajnoga" },
  { id: "A", krotko: "autobus", dlugo: "Autobus lub tramwaj" },
  { id: "S", krotko: "samochód", dlugo: "Samochód" },
] as const;

/** Surowe odpowiedzi klasy IVa – dokładnie w kolejności z lekcji. */
const ODPOWIEDZI = "P,R,A,P,S,P,A,P,R,P,S,A,P,R,P,S,P,A,R,P,P,S,R,A,P".split(",");
const LICZBA_UCZNIOW = ODPOWIEDZI.length; // 25
const OS_MAX = 12;

export default function PlotkiIDiagram() {
  const scene = useScene();
  const n = Math.max(0, Math.min(LICZBA_UCZNIOW, Math.round(Number(useSceneValue("n", 0)) || 0)));
  const plotki = useSceneValue<unknown>("plotki", true) !== false;
  const wskaz = String(useSceneValue("wskaz", ""));
  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const W = viewWidth(size, H, 420, 960);
  const wide = W >= 760;
  const ruch = scene.motion > 0;

  const [dodane, setDodane] = useState<number[]>([0, 0, 0, 0]);
  useEffect(() => {
    setDodane([0, 0, 0, 0]);
  }, [scene.step]);

  const zKarteczek = KATEGORIE.map((k) => ODPOWIEDZI.slice(0, n).filter((x) => x === k.id).length);
  const liczby = zKarteczek.map((v, i) => v + dodane[i]!);
  const glosy = liczby.reduce((a, b) => a + b, 0);
  const extra = dodane.reduce((a, b) => a + b, 0);
  const ostatnia = n > 0 ? KATEGORIE.findIndex((k) => k.id === ODPOWIEDZI[n - 1]) : -1;

  /* ── karteczki ── */
  const naRzad = wide && W >= 900 ? 25 : 13;
  const pitch = Math.min(34, (W - 24) / naRzad);
  const kw = pitch - 5;
  const kx0 = W / 2 - (naRzad * pitch - 5) / 2;
  const karteczka = (i: number) => ({ x: kx0 + (i % naRzad) * pitch, y: 12 + Math.floor(i / naRzad) * 38 });
  const pasDol = naRzad === 25 ? 46 : 84;

  /* ── tabela ── */
  const tx0 = 12;
  const labelW = wide ? 206 : 104;
  const tallyX = tx0 + labelW + 6;
  const tallyW = wide ? 128 : 100;
  const countX = tallyX + tallyW + 18;
  const rowH = naRzad === 25 ? 44 : 40;
  const headY = pasDol + 28;
  const rowY = (i: number) => headY + 14 + i * rowH; // górna krawędź wiersza
  const sumY = rowY(4);
  const krok = wide ? 8 : 7; // odstęp kresek

  /** Kreski jednej kategorii: płotki po 5 albo luzem. */
  const kreski = (ile: number, x0: number, yTop: number, h: number, nowa: boolean) => {
    const out: ReactElement[] = [];
    let x = x0;
    for (let j = 0; j < ile; j++) {
      const najnowsza = nowa && j === ile - 1;
      const col = najnowsza ? P.accent : P.x;
      const cls = najnowsza && ruch ? "pd-in" : undefined;
      if (plotki && j % 5 === 4) {
        // piąta kreska przekreśla cztery poprzednie
        const xa = x - 4 * krok - 3;
        out.push(<line key={j} className={cls} x1={xa} y1={yTop + h - 3} x2={x - krok + 3} y2={yTop + 3} stroke={col} strokeWidth={2.6} strokeLinecap="round" />);
        x += 6; // odstęp między płotkami
      } else {
        out.push(<line key={j} className={cls} x1={x} y1={yTop} x2={x} y2={yTop + h} stroke={col} strokeWidth={2.6} strokeLinecap="round" />);
        x += krok;
      }
    }
    return out;
  };

  /* ── diagram ── */
  const cx0 = countX + 34;
  const cx1 = W - 14;
  const axisX = cx0 + 22;
  const baseY = sumY + rowH - 6;
  const topY = headY - 6;
  const unit = (baseY - topY) / OS_MAX;
  const area = cx1 - axisX - 6;
  const barGap = Math.min(18, area / 12);
  const barW = Math.min(56, (area - barGap * 5) / 4);
  const barX = (i: number) => axisX + barGap + i * (barW + barGap) + (area - (4 * barW + 5 * barGap)) / 2;
  const tw = useTween(liczby.map((v) => Math.min(v, OS_MAX + 2)), 7, ruch);

  const dodaj = (i: number) =>
    liczby[i]! < 13 &&
    setDodane((d) => {
      const q = [...d];
      q[i] = q[i]! + 1;
      return q;
    });

  /* ── kontrola sumy ── */
  const zgodnie = glosy === n;
  let linia1 = "";
  let linia2 = "";
  let kolor1: string = P.text;
  if (n === 0 && extra === 0) {
    linia1 = "Same litery – jeszcze nic nie policzono";
    linia2 = "przeczytaj pierwszą karteczkę ▸";
    kolor1 = P.muted;
  } else {
    linia1 = `${liczby.join(" + ")} = ${glosy} głosów  ·  ${n} ${n === 1 ? "karteczka" : n % 10 >= 2 && n % 10 <= 4 && (n < 10 || n > 20) ? "karteczki" : "karteczek"} ${zgodnie ? "✓" : "≠"}`;
    kolor1 = zgodnie ? (n === LICZBA_UCZNIOW ? P.accent : P.text) : P.warn;
    linia2 = !zgodnie
      ? "głosów więcej niż karteczek – coś policzono dwa razy"
      : n === LICZBA_UCZNIOW
        ? "wszystkie 25 karteczek policzone dokładnie raz"
        : `przeczytano ${n} z ${LICZBA_UCZNIOW} karteczek`;
  }

  /* ── przyciski ── */
  const by = sumY + rowH + 16;
  const btns = [
    { key: "dalej", label: "następna odpowiedź ▸", w: 228, ok: n < LICZBA_UCZNIOW, on: () => scene.setValue("n", n + 1), col: P.accent },
    {
      key: "reset",
      label: "↺ od nowa",
      w: 128,
      ok: n > 0 || extra > 0,
      on: () => {
        setDodane([0, 0, 0, 0]);
        if (n !== 0) scene.setValue("n", 0);
      },
      col: P.muted,
    },
  ];
  const bTot = btns.reduce((a, b) => a + b.w, 0) + 12;
  let bx = W / 2 - bTot / 2;
  const sy = by + 46 + 30;

  const pierwszyPlotek = liczby.findIndex((v) => v >= 5);

  return (
    <SvgStage ref={svgRef} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Zliczanie odpowiedzi klasy IVa: ${linia1}`}>
      <style>{`
        .pd-btn, .pd-kat { cursor: pointer; }
        .pd-btn:hover rect { fill-opacity: .26; }
        .pd-kat:hover rect.pd-tlo { fill-opacity: .08; }
        .pd-in { animation: pd-in .45s cubic-bezier(.3,.7,.2,1); transform-box: fill-box; transform-origin: 50% 100%; }
        @keyframes pd-in { from { transform: scaleY(0); opacity: 0; } to { transform: none; opacity: 1; } }
        @media (prefers-reduced-motion: reduce) { .pd-in { animation: none; } }
      `}</style>

      {/* surowe karteczki */}
      <SvgPart id="karteczki" anchor={[Math.min(W - 14, kx0 + naRzad * pitch + 6), 22]}>
        {ODPOWIEDZI.map((l, i) => {
          const { x, y } = karteczka(i);
          const przecz = i < n;
          const teraz = i === n - 1;
          const col = teraz ? P.accent : przecz ? P.dim : P.text;
          return (
            <g key={i} opacity={przecz && !teraz ? 0.55 : 1}>
              <rect x={x} y={y} width={kw} height={32} rx={6} fill={teraz ? P.accent : "#f2f1f8"} fillOpacity={teraz ? 0.18 : 0.06} stroke={col} strokeOpacity={teraz ? 1 : 0.5} strokeWidth={teraz ? 2.2 : 1.2} />
              <text x={x + kw / 2} y={y + 22} textAnchor="middle" fontSize={17} fontWeight={700} fill={col} fontFamily={FONT}>
                {l}
              </text>
              {przecz && !teraz && <line x1={x + 5} y1={y + 27} x2={x + kw - 5} y2={y + 5} stroke={P.dim} strokeWidth={1.4} />}
            </g>
          );
        })}
      </SvgPart>

      {/* tabela liczebności */}
      <SvgPart id="tabela" anchor={[tx0 + 8, headY - 22]}>
        <g fontFamily={FONT} fontSize={15} fill={P.muted}>
          <text x={tx0 + 4} y={headY}>sposób</text>
          <text x={tallyX} y={headY}>zliczanie</text>
        </g>
        <line x1={tx0} x2={countX + 20} y1={headY + 8} y2={headY + 8} stroke={P.faint} strokeWidth={1} />
        {KATEGORIE.map((k, i) => {
          const y = rowY(i);
          const tu = i === ostatnia && dodane[i] === 0;
          return (
            <g key={k.id} className="pd-kat" role="button" aria-label={`Dodaj głos: ${k.dlugo}`} onClick={(e) => { e.stopPropagation(); dodaj(i); }}>
              <rect className="pd-tlo" x={tx0} y={y + 2} width={countX + 20 - tx0} height={rowH - 4} rx={8} fill="#f2f1f8" fillOpacity={0.02} />
              <text x={tx0 + 4} y={y + rowH / 2 + 6} fontSize={17} fontFamily={FONT} fill={tu ? P.accent : P.text}>
                <tspan fontWeight={700}>{k.id}</tspan>
                <tspan dx={8} fill={tu ? P.accent : P.muted}>{wide ? k.dlugo : k.krotko}</tspan>
              </text>
              {kreski(liczby[i]!, tallyX + 3, y + 9, rowH - 18, i === ostatnia || dodane[i]! > 0)}
            </g>
          );
        })}
        <line x1={tx0} x2={countX + 20} y1={sumY + 4} y2={sumY + 4} stroke={P.faint} strokeWidth={1} />
        <text x={tx0 + 4} y={sumY + rowH / 2 + 8} fontSize={17} fontWeight={700} fill={P.text} fontFamily={FONT}>
          Razem
        </text>
      </SvgPart>

      {/* pierwszy pełny płotek (do odkrywania) */}
      <SvgPart id="plotek" anchor={[tallyX + 5 * krok + 8, (pierwszyPlotek >= 0 ? rowY(pierwszyPlotek) : rowY(0)) + 6]}>
        <rect
          x={tallyX - 4}
          y={(pierwszyPlotek >= 0 ? rowY(pierwszyPlotek) : rowY(0)) + 4}
          width={4 * krok + 12}
          height={rowH - 8}
          rx={6}
          fill="transparent"
          stroke={scene.active === "plotek" || scene.focus === "plotek" || wskaz === "plotek" ? P.accent : "none"}
          strokeWidth={2}
          strokeDasharray="5 4"
        />
      </SvgPart>

      <SvgPart id="liczba" anchor={[countX + 22, headY - 4]}>
        <text x={countX} y={headY} textAnchor="middle" fontSize={15} fill={P.muted} fontFamily={FONT}>
          liczba
        </text>
        {liczby.map((v, i) => (
          <text key={i} x={countX} y={rowY(i) + rowH / 2 + 8} textAnchor="middle" fontSize={21} fontWeight={700} fill={i === ostatnia ? P.accent : P.text} fontFamily={FONT} style={{ fontVariantNumeric: "tabular-nums" }}>
            {v}
          </text>
        ))}
      </SvgPart>
      <SvgPart id="suma" anchor={[countX + 24, sumY + 12]}>
        <text x={countX} y={sumY + rowH / 2 + 9} textAnchor="middle" fontSize={22} fontWeight={800} fill={kolor1 === P.muted ? P.text : kolor1} fontFamily={FONT}>
          {glosy}
        </text>
        <text x={W / 2} y={sy} textAnchor="middle" fontSize={17} fontWeight={600} fill={kolor1} fontFamily={FONT} style={{ fontVariantNumeric: "tabular-nums" }}>
          {linia1}
        </text>
        <text x={W / 2} y={sy + 22} textAnchor="middle" fontSize={15} fill={P.muted} fontFamily={FONT}>
          {linia2}
        </text>
      </SvgPart>

      {/* diagram słupkowy */}
      <SvgPart id="diagram" anchor={[cx1 - 10, topY + 4]}>
        {Array.from({ length: OS_MAX / 2 + 1 }, (_, k) => {
          const v = k * 2;
          const y = baseY - v * unit;
          return (
            <g key={v}>
              <line x1={axisX} x2={cx1} y1={y} y2={y} stroke={v === 0 ? P.line : P.grid} strokeWidth={v === 0 ? 1.6 : 1} />
              {v % 4 === 0 && (
                <text x={axisX - 6} y={y + 5} textAnchor="end" fontSize={15} fill={P.muted} fontFamily={FONT}>
                  {v}
                </text>
              )}
            </g>
          );
        })}
        <line x1={axisX} x2={axisX} y1={topY} y2={baseY} stroke={P.line} strokeWidth={1.6} />
        {KATEGORIE.map((k, i) => {
          const h = Math.max(0, tw[i]!) * unit;
          const x = barX(i);
          const tu = i === ostatnia;
          return (
            <g key={k.id} className="pd-kat" role="button" aria-label={`Dodaj głos: ${k.dlugo}`} onClick={(e) => { e.stopPropagation(); dodaj(i); }}>
              <rect x={x - 4} y={topY} width={barW + 8} height={baseY - topY} fill="transparent" />
              <rect x={x} y={baseY - h} width={barW} height={h} rx={3} fill={P.x} fillOpacity={0.8} />
              {tu && h > 0 && <rect x={x} y={baseY - h} width={barW} height={Math.min(h, unit)} rx={3} fill={P.accent} />}
              {liczby[i]! > 0 && (
                <text x={x + barW / 2} y={baseY - h - 6} textAnchor="middle" fontSize={15} fontWeight={700} fill={tu ? P.accent : P.text} fontFamily={FONT}>
                  {liczby[i]}
                </text>
              )}
              <text x={x + barW / 2} y={baseY + 20} textAnchor="middle" fontSize={16} fontWeight={700} fill={tu ? P.accent : P.muted} fontFamily={FONT}>
                {k.id}
              </text>
            </g>
          );
        })}
      </SvgPart>

      <SvgPart id="przyciski" anchor={[Math.min(W - 16, W / 2 + bTot / 2 + 14), by - 4]}>
        {btns.map((b) => {
          const x = bx;
          bx += b.w + 12;
          const col = b.ok ? b.col : P.dim;
          return (
            <g
              key={b.key}
              className={b.ok ? "pd-btn" : undefined}
              role="button"
              aria-label={b.key === "dalej" ? "Następna odpowiedź" : "Od nowa"}
              aria-disabled={!b.ok}
              opacity={b.ok ? 1 : 0.45}
              onClick={(e) => {
                e.stopPropagation();
                if (b.ok) b.on();
              }}
            >
              <rect x={x} y={by} width={b.w} height={44} rx={22} fill={col} fillOpacity={0.14} stroke={col} strokeWidth={1.6} />
              <text x={x + b.w / 2} y={by + 28} textAnchor="middle" fontSize={17} fontWeight={600} fill={col} fontFamily={FONT}>
                {b.label}
              </text>
            </g>
          );
        })}
      </SvgPart>
    </SvgStage>
  );
}
