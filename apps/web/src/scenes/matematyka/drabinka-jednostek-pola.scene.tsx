/**
 * Drabinka jednostek pola (SVG, kl. V).
 *
 * Szczeble: 1 mm² → 1 cm² → 1 dm² → 1 m² → 1 a → 1 ha → 1 km². Każdy szczebel to kwadrat o boku 10 razy
 * dłuższym, więc o polu 100 razy większym. Przejście na wyższy szczebel to oddalenie („zoom”): dotychczasowy
 * kwadrat kurczy się do małej kratki w lewym dolnym rogu nowego, a nowy kwadrat jest podzielony na 10 × 10
 * takich kratek. Przy każdym szczeblu przykład z życia (z tabeli w lekcji). Kliknięcie szczebla drabinki
 * przenosi na ten szczebel. „gesta” dorysowuje kratki o dwa szczeble mniejsze (np. 100 × 100 cm² w 1 m²).
 *
 * Elementy (id → YAML `parts`): kwadrat, mala-kratka, siatka, bok, drabinka, rownosc, przyklad.
 * Stan: szczebel (0 = mm², 1 = cm², 2 = dm², 3 = m², 4 = a, 5 = ha, 6 = km²), gesta (siatka o dwa szczeble mniejsza).
 */
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { FONT, P, useElementSize, viewWidth } from "./plansza";
import { useTween } from "./wspolne-2d";

const H = 440;

const SZCZEBLE = [
  { u: "mm²", nazwa: "milimetr kwadratowy", bok: "1 mm", przyklad: "ziarenko maku, główka szpilki" },
  { u: "cm²", nazwa: "centymetr kwadratowy", bok: "1 cm = 10 mm", przyklad: "paznokieć kciuka, 4 kratki w zeszycie" },
  { u: "dm²", nazwa: "decymetr kwadratowy", bok: "1 dm = 10 cm", przyklad: "podstawka pod kubek, otwarta dłoń" },
  { u: "m²", nazwa: "metr kwadratowy", bok: "1 m = 10 dm", przyklad: "blat stołu, mały dywanik" },
  { u: "a", nazwa: "ar", bok: "10 m", przyklad: "mały ogródek działkowy, dwie klasy lekcyjne" },
  { u: "ha", nazwa: "hektar", bok: "100 m", przyklad: "boisko z bieżnią, mały park miejski" },
  { u: "km²", nazwa: "kilometr kwadratowy", bok: "1 km = 1000 m", przyklad: "mała dzielnica miasta, duże jezioro" },
] as const;
/** bok kwadratu poprzedniego szczebla (do podpisu małej kratki) */
const BOK_KROTKO = ["1 mm", "1 cm", "1 dm", "1 m", "10 m", "100 m", "1 km"];

const fit = (text: string, maxW: number, fs: number) => Math.min(fs, maxW / (text.length * 0.54));

export default function DrabinkaJednostekPola() {
  const scene = useScene();
  const sz = Math.round(Math.min(6, Math.max(0, Number(useSceneValue("szczebel", 3)) || 0)));
  const gesta = !!useSceneValue("gesta", false);
  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const W = viewWidth(size, H, 460, 900);
  const narrow = W < 640;
  const sel = scene.active ?? scene.focus;
  const [z] = useTween([sz], 2.4, scene.motion > 0);
  const zz = z!;

  /* ── układ ── */
  const ladW = narrow ? 86 : 120;
  const areaX = ladW + 16;
  const areaW = W - areaX - 16;
  const S = Math.min(areaW - 20, H - 170);
  const sx = areaX + (areaW - S) / 2;
  const sy = 22;
  const ax = sx; // wspólny róg (lewy dolny)
  const ay = sy + S;
  const cx = areaX + areaW / 2;

  const cur = SZCZEBLE[sz]!;
  const prev = sz > 0 ? SZCZEBLE[sz - 1]! : null;
  const prev2 = sz > 1 ? SZCZEBLE[sz - 2]! : null;
  const rownosc = prev ? (prev2 ? `1 ${cur.u} = 100 ${prev.u} = 10 000 ${prev2.u}` : `1 ${cur.u} = 100 ${prev.u}`) : `1 ${cur.u} – najmniejsza jednostka w tabeli`;
  const malyBok = S / 10;

  /* kwadraty wszystkich szczebli w skali bieżącego „zoomu” */
  const kwadraty = SZCZEBLE.map((_, j) => ({ j, a: S * 10 ** (j - zz) })).filter((q) => q.a > 1.2 && q.a < S * 14);
  const clipId = "djp-clip";

  /* drabinka */
  const rTop = 36;
  const rBot = H - 34;
  const ry = (j: number) => rBot - (j / 6) * (rBot - rTop);

  const przyklady = cur.przyklad.split(", ");

  return (
    <SvgStage ref={svgRef} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`1 ${cur.u}: kwadrat o boku ${cur.bok}. ${rownosc}`}>
      <defs>
        <clipPath id={clipId}>
          <rect x={sx - 2} y={sy - 2} width={S + 4} height={S + 4} />
        </clipPath>
      </defs>

      {/* drabinka: km² na górze, mm² na dole */}
      <SvgPart id="drabinka" anchor={[ladW - 6, ry(6) - 20]}>
        <line x1={18} x2={18} y1={rTop - 16} y2={rBot + 16} stroke={P.faint} strokeWidth={3} strokeLinecap="round" />
        <line x1={ladW - 6} x2={ladW - 6} y1={rTop - 16} y2={rBot + 16} stroke={P.faint} strokeWidth={3} strokeLinecap="round" />
        {SZCZEBLE.map((q, j) => {
          const on = j === sz;
          return (
            <g
              key={q.u}
              style={{ cursor: "pointer" }}
              onClick={(e) => {
                e.stopPropagation();
                scene.setValue("szczebel", j);
              }}
            >
              <rect x={14} y={ry(j) - 17} width={ladW - 16} height={34} rx={9} fill={on ? P.accent : "rgba(242,241,248,0.06)"} fillOpacity={on ? 0.92 : 1} stroke={on ? P.accent : P.faint} />
              <text x={(14 + ladW - 2) / 2} y={ry(j) + 7} textAnchor="middle" fontSize={19} fontWeight={700} fill={on ? "#0b0a17" : P.muted} fontFamily={FONT}>
                {q.u}
              </text>
              {j < 6 && !narrow && (
                <text x={ladW + 2} y={(ry(j) + ry(j + 1)) / 2 + 5} fontSize={14} fill={P.dim} fontFamily={FONT}>
                  ×100
                </text>
              )}
            </g>
          );
        })}
      </SvgPart>

      {/* kwadraty: bieżący i sąsiednie szczeble (oddalanie) */}
      <g clipPath={`url(#${clipId})`} pointerEvents="none">
        {kwadraty.map(({ j, a }) => {
          const c = a / 10; // bok kratki poprzedniego szczebla
          const gridA = Math.min(1, Math.max(0, (c - 3) / 14)) * 0.45;
          const isCur = j === sz;
          const isPrev = j === sz - 1;
          return (
            <g key={j}>
              <rect x={ax} y={ay - a} width={a} height={a} fill={isPrev ? P.accent : "rgba(242,241,248,0.03)"} fillOpacity={isPrev ? 0.55 : 1} stroke={isCur ? P.accent : P.line} strokeWidth={isCur ? 3 : 1.5} strokeOpacity={isCur ? 1 : 0.6} />
              {gridA > 0.01 &&
                Array.from({ length: 9 }, (_, i) => (
                  <g key={i} stroke={P.text} strokeOpacity={gridA} strokeWidth={1}>
                    <line x1={ax + (i + 1) * c} x2={ax + (i + 1) * c} y1={ay - a} y2={ay} />
                    <line x1={ax} x2={ax + a} y1={ay - a + (i + 1) * c} y2={ay - a + (i + 1) * c} />
                  </g>
                ))}
            </g>
          );
        })}
      </g>

      {/* klikalne elementy bieżącego kwadratu */}
      <SvgPart id="kwadrat" anchor={[sx + S - 4, sy + 4]}>
        <rect x={sx} y={sy} width={S} height={S} fill="transparent" />
        {sel === "kwadrat" && <rect x={sx - 5} y={sy - 5} width={S + 10} height={S + 10} rx={6} fill="none" stroke={P.text} strokeWidth={2} />}
      </SvgPart>
      <SvgPart id="siatka" anchor={[sx + S / 2, sy + S / 2]}>
        {gesta && sz > 1 && (
          <g pointerEvents="none" stroke={P.text} strokeOpacity={0.3} strokeWidth={0.7}>
            {Array.from({ length: 99 }, (_, i) =>
              (i + 1) % 10 === 0 ? null : (
                <g key={i}>
                  <line x1={sx + ((i + 1) * S) / 100} x2={sx + ((i + 1) * S) / 100} y1={sy} y2={sy + S} />
                  <line x1={sx} x2={sx + S} y1={sy + ((i + 1) * S) / 100} y2={sy + ((i + 1) * S) / 100} />
                </g>
              ),
            )}
          </g>
        )}
      </SvgPart>
      <SvgPart id="mala-kratka" anchor={[ax + malyBok + 14, ay - malyBok - 8]}>
        {prev && Math.abs(zz - sz) < 0.05 && (
          <g pointerEvents="none">
            {sel === "mala-kratka" && <rect x={ax - 4} y={ay - malyBok - 4} width={malyBok + 8} height={malyBok + 8} rx={4} fill="none" stroke={P.text} strokeWidth={2.5} />}
            <text x={ax + malyBok + 8} y={ay - malyBok / 2 + 6} fontSize={17} fontWeight={700} fill={P.accent} fontFamily={FONT}>
              1 {prev.u} · bok {BOK_KROTKO[sz - 1]}
            </text>
          </g>
        )}
      </SvgPart>

      {/* bok kwadratu */}
      <SvgPart id="bok" anchor={[sx + S / 2 + 60, sy + S + 26]}>
        <g pointerEvents="none">
          <path d={`M${sx},${sy + S + 10} v8 M${sx},${sy + S + 14} H${sx + S} M${sx + S},${sy + S + 10} v8`} stroke={P.x} strokeWidth={2} fill="none" />
          <text x={sx + S / 2} y={sy + S + 38} textAnchor="middle" fontSize={18} fontWeight={700} fill={P.x} fontFamily={FONT}>
            bok: {cur.bok}
          </text>
        </g>
      </SvgPart>

      {/* 1 a = 100 m² */}
      <SvgPart id="rownosc" anchor={[cx + Math.min(areaW / 2, 170), sy + S + 66]}>
        <text x={cx} y={sy + S + 76} textAnchor="middle" fontSize={fit(rownosc, areaW, 23)} fontWeight={700} fill={P.accent} fontFamily={FONT}>
          {rownosc}
        </text>
      </SvgPart>

      {/* przykład z życia */}
      <SvgPart id="przyklad" anchor={[cx - Math.min(areaW / 2, 160), H - 22]}>
        {przyklady.map((t, i) => (
          <text key={i} x={cx} y={sy + S + 104 + i * 24} textAnchor="middle" fontSize={fit(t, areaW, 18)} fill={P.text} fontFamily={FONT}>
            {i === 0 ? `${cur.nazwa}: ${t}` : t}
          </text>
        ))}
      </SvgPart>
    </SvgStage>
  );
}
