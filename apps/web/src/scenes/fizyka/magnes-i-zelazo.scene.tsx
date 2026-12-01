/**
 * Magnes i żelazo: jak magnes namagnesowuje materiał magnetyczny (SVG, bez three.js).
 * zespół: f8
 *
 * Z lewej magnes sztabkowy (biegun N zwrócony w prawo – fioletowy, jak w innych scenach fizyki; S szary).
 * Z prawej sztabka badanego materiału. W żelazie, stali i niklu rysujemy „magnesiki” – małe obszary, w których
 * atomy-magnesiki są już ustawione zgodnie (domeny magnetyczne). Każdy rysujemy jak igłę kompasu
 * (fioletowy koniec = N). Bez magnesu ustawione są bezładnie, więc ich pola się znoszą.
 *
 * Model: odległość magnesu od sztabki 0–10 cm (suwak `odleglosc` 0–100 albo przeciąganie magnesu). Pole magnesu
 * w miejscu magnesika maleje szybko z odległością r od bieguna: B = 1 / (1 + (r / 2,5 cm)³). Stopień ustawienia
 * magnesika a = min(1, k·B), gdzie k mówi, jak łatwo materiał się namagnesowuje (żelazo 4, stal 2,5, nikiel 2).
 * Po osłabieniu pola zostaje część największego ustawienia (pozostałość): żelazo 8%, nikiel 30%, stal 80% –
 * dlatego stal po odsunięciu magnesu sama zostaje magnesem. „Uderz młotkiem” zmniejsza pozostałość o 60%.
 * Namagnesowanie M = średnia z cos kąta magnesików (−1…1). Gdy M > 0,15, na końcach sztabki pojawiają się bieguny
 * (bliżej N magnesu – S), siła przyciągania rośnie z M i z polem przy bliższym końcu, a z dalszego końca zwisa
 * tyle spinaczy, ile udźwignie namagnesowana sztabka (0–4). Aluminium, miedź i drewno nie mają magnesików,
 * które mogłyby się ustawić – magnes praktycznie na nie nie działa (ich słabych oddziaływań nie rysujemy).
 *
 * Elementy (id → YAML `parts`): "magnes", "biegun-n", "probka", "magnesiki", "bieguny", "spinacze", "sila".
 * Stan (`controls` / `state` / `params`):
 *   material  "zelazo" | "stal" | "nikiel" | "aluminium" | "miedz" | "drewno"   (domyślnie "zelazo")
 *   odleglosc 0–100 (0 = magnes dotyka sztabki, 100 = 10 cm), domyślnie 100
 *   magnes    bool – magnes na stole (false: zabrany daleko), domyślnie true
 *   namagnesowana bool – sztabka była już wcześniej przy magnesie (na początku kroku magnesiki pamiętają pełne
 *             ustawienie z chwili, gdy magnes jej dotykał, więc zostaje pozostałość: stal – 80%, żelazo – 8%),
 *             domyślnie false
 */
import { useEffect, useMemo, useRef, useState, type PointerEvent as RPointerEvent } from "react";
import { SvgPart, SvgStage, seeded, useScene, useSceneValue } from "../kit";
import { Btn } from "./dzialo-newtona-wspolne";
import { F, FONT, clamp, svgPoint, useElementSize, viewWidth } from "./svg-wspolne";

const H = 440;
const S_SZARY = "#d3d6ea";
const KOLUMNY = 6;
const WIERSZE = 2;
const DL_CM = 6; // długość sztabki

interface Material {
  nazwa: string;
  k: number; // łatwość namagnesowania (0 = materiał niemagnetyczny)
  pozostalosc: number;
  kolor: string;
}

const MATERIALY: Record<string, Material> = {
  zelazo: { nazwa: "żelazo", k: 4, pozostalosc: 0.08, kolor: "#7d8296" },
  stal: { nazwa: "stal (hartowana)", k: 2.5, pozostalosc: 0.8, kolor: "#8f97b3" },
  nikiel: { nazwa: "nikiel", k: 2, pozostalosc: 0.3, kolor: "#a9a596" },
  aluminium: { nazwa: "aluminium", k: 0, pozostalosc: 0, kolor: "#c9ccd8" },
  miedz: { nazwa: "miedź", k: 0, pozostalosc: 0, kolor: "#c9794f" },
  drewno: { nazwa: "drewno", k: 0, pozostalosc: 0, kolor: "#a97c4d" },
};

const pole = (rCm: number) => 1 / (1 + (Math.max(0, rCm) / 2.5) ** 3);

/** Kąt pośredni między a i b (radiany) – krótszą drogą. */
function wstronę(a: number, b: number, t: number) {
  let d = b - a;
  while (d > Math.PI) d -= 2 * Math.PI;
  while (d < -Math.PI) d += 2 * Math.PI;
  return a + d * t;
}

function Igla({ x, y, kat, dl = 28 }: { x: number; y: number; kat: number; dl?: number }) {
  const c = Math.cos(kat);
  const s = Math.sin(kat);
  const h = dl / 2;
  const n = { x: x + c * h, y: y + s * h };
  const sx = { x: x - c * h, y: y - s * h };
  const px = -s * 5;
  const py = c * 5;
  return (
    <g>
      <polygon points={`${n.x},${n.y} ${x + px},${y + py} ${x - px},${y - py}`} fill={F.violet} />
      <polygon points={`${sx.x},${sx.y} ${x + px},${y + py} ${x - px},${y - py}`} fill="#5d6078" />
      <circle cx={x} cy={y} r={2} fill={F.ink} />
    </g>
  );
}

function Spinacz({ x, y }: { x: number; y: number }) {
  return <rect x={x - 7} y={y} width={14} height={30} rx={7} fill="none" stroke="#c9cde0" strokeWidth={2.4} />;
}

export default function MagnesIZelazo() {
  const scene = useScene();
  const matId = String(useSceneValue("material", "zelazo"));
  const odl = clamp(Number(useSceneValue("odleglosc", 100)) || 0, 0, 100);
  const naStole = useSceneValue<unknown>("magnes", true) !== false;
  const wczesniej = !!useSceneValue("namagnesowana", false);
  const mat = MATERIALY[matId] ?? MATERIALY.zelazo!;
  const [ref, size] = useElementSize<SVGSVGElement>();
  const W = viewWidth(size, H, 400, 820, 720);

  /* ── geometria ── */
  const yc = 186;
  const dlMagn = clamp(W * 0.24, 100, 170);
  const szer = clamp(W * 0.46, 190, 300); // sztabka na ekranie
  const pxCm = szer / DL_CM;
  const xProbki = W - 20 - szer;
  const maxGapPx = Math.max(40, xProbki - 20 - dlMagn);
  // odległość naprawdę: 0–10 cm; na rysunku przerwa jest ściśnięta do dostępnego miejsca
  const gapCm = naStole ? (odl / 100) * 10 : 40;
  const xN = xProbki - 2 - (odl / 100) * maxGapPx; // koniec N magnesu na ekranie
  const widacMagnes = naStole;

  /* ── magnesiki ── */
  const baza = useMemo(() => {
    // Kierunki losujemy parami przeciwnych sobie: bez magnesu pola magnesików znoszą się wtedy dokładnie (M = 0).
    // Przy dwunastu zupełnie losowych kierunkach średnia wychodziła ok. 0,3 i podpis twierdził, że sztabka,
    // która jeszcze nie spotkała magnesu, „jest magnesem”.
    const r = seeded(7);
    const pary = Array.from({ length: (KOLUMNY * WIERSZE) / 2 }, () => r() * Math.PI * 2);
    const wszystkie = [...pary, ...pary.map((a) => a + Math.PI)];
    for (let i = wszystkie.length - 1; i > 0; i--) {
      const j = Math.floor(r() * (i + 1));
      [wszystkie[i], wszystkie[j]] = [wszystkie[j]!, wszystkie[i]!];
    }
    return wszystkie;
  }, []);
  const pozycje = useMemo(
    () =>
      Array.from({ length: KOLUMNY * WIERSZE }, (_, i) => {
        const kol = i % KOLUMNY;
        const wiersz = Math.floor(i / KOLUMNY);
        return { cm: ((kol + 0.5) / KOLUMNY) * DL_CM, y: yc - 20 + wiersz * 40 };
      }),
    [],
  );
  const teraz = pozycje.map((p) => (mat.k > 0 ? Math.min(1, mat.k * pole(gapCm + p.cm)) : 0));
  const przyDotyku = pozycje.map((p) => (mat.k > 0 ? Math.min(1, mat.k * pole(p.cm)) : 0));

  // pozostałość: największe ustawienie w tym kroku (lokalnie; wraca przy zmianie kroku albo materiału)
  const [szczyt, setSzczyt] = useState<number[]>(() => (wczesniej ? przyDotyku : teraz.map(() => 0)));
  const klucz = `${scene.step}|${matId}|${wczesniej}`;
  const ostatni = useRef(klucz);
  useEffect(() => {
    if (ostatni.current !== klucz) {
      ostatni.current = klucz;
      setSzczyt(wczesniej ? przyDotyku : teraz);
      return;
    }
    if (teraz.some((a, i) => a > (szczyt[i] ?? 0) + 1e-3)) setSzczyt(teraz.map((a, i) => Math.max(a, szczyt[i] ?? 0)));
  }, [klucz, teraz.join(",")]); // eslint-disable-line react-hooks/exhaustive-deps

  const ustawienie = teraz.map((a, i) => Math.max(a, mat.pozostalosc * (szczyt[i] ?? 0)));
  const katy = ustawienie.map((a, i) => wstronę(baza[i]!, 0, a));
  const M = mat.k > 0 ? katy.reduce((s, k) => s + Math.cos(k), 0) / katy.length : 0;
  const Bblisko = pole(gapCm + 0.2);
  const sila = M > 0.15 && widacMagnes ? clamp(M * Bblisko * 2.2, 0, 1) : 0;
  const spinacze = M > 0.3 ? clamp(Math.round((M - 0.25) * 5.5), 0, 4) : 0;
  const bieguny = clamp((M - 0.15) / 0.5, 0, 1);

  /* ── przeciąganie magnesu ── */
  const svgRef = useRef<SVGSVGElement | null>(null);
  const chwyt = useRef(0);
  const onDown = (e: RPointerEvent<SVGGElement>) => {
    const svg = (e.currentTarget as SVGGElement).ownerSVGElement;
    svgRef.current = svg;
    const p = svgPoint(svg, e.clientX, e.clientY);
    chwyt.current = p ? p.x - xN : 0;
    (e.currentTarget as SVGGElement).setPointerCapture(e.pointerId);
  };
  const onMove = (e: RPointerEvent<SVGGElement>) => {
    if (!(e.currentTarget as SVGGElement).hasPointerCapture(e.pointerId)) return;
    const p = svgPoint(svgRef.current, e.clientX, e.clientY);
    if (!p) return;
    const gapPx = xProbki - 2 - (p.x - chwyt.current);
    const v = Math.round(clamp((gapPx / maxGapPx) * 100, 0, 100));
    if (v !== odl) scene.setValue("odleglosc", v);
  };

  const odlTekst = `${Math.round(gapCm * 10) / 10}`.replace(".", ",");

  return (
    <SvgStage ref={ref} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Magnes i sztabka: ${mat.nazwa}`}>
      {/* stół */}
      <line x1={10} y1={yc + 160} x2={W - 10} y2={yc + 160} stroke={F.line} strokeWidth={2} />

      {/* magnes */}
      {widacMagnes && (
        <SvgPart id="magnes" anchor={[xN - dlMagn * 0.75, yc - 50]}>
          <g
            role="slider"
            aria-label="Magnes – przeciągnij w lewo albo w prawo"
            aria-valuenow={odl}
            style={{ cursor: "grab", touchAction: "none" }}
            onPointerDown={onDown}
            onPointerMove={onMove}
            onPointerUp={(e) => (e.currentTarget as SVGGElement).releasePointerCapture(e.pointerId)}
          >
            <rect x={xN - dlMagn - 6} y={yc - 44} width={dlMagn + 12} height={88} fill="transparent" />
            <rect x={xN - dlMagn} y={yc - 28} width={dlMagn / 2} height={56} rx={5} fill={S_SZARY} />
            <text x={xN - dlMagn * 0.75} y={yc + 8} textAnchor="middle" fontSize={22} fontWeight={700} fill={F.ink} fontFamily={FONT}>
              S
            </text>
          </g>
        </SvgPart>
      )}
      {widacMagnes && (
        <SvgPart id="biegun-n" anchor={[xN - dlMagn * 0.25, yc - 50]}>
          <g style={{ cursor: "grab", touchAction: "none" }} onPointerDown={onDown} onPointerMove={onMove} onPointerUp={(e) => (e.currentTarget as SVGGElement).releasePointerCapture(e.pointerId)}>
            <rect x={xN - dlMagn / 2} y={yc - 28} width={dlMagn / 2} height={56} rx={5} fill={F.violet} />
            <text x={xN - dlMagn * 0.25} y={yc + 8} textAnchor="middle" fontSize={22} fontWeight={700} fill={F.ink} fontFamily={FONT}>
              N
            </text>
          </g>
        </SvgPart>
      )}
      {widacMagnes && (
        <text x={Math.min((xN + xProbki) / 2, xProbki - 30)} y={yc + 78} textAnchor="middle" fontSize={17} fill={F.muted} fontFamily={FONT}>
          {`${odlTekst} cm`}
        </text>
      )}

      {/* siła przyciągania */}
      {sila > 0.03 && (
        <SvgPart id="sila" anchor={[xProbki + 16, yc - 64]}>
          <line x1={xProbki + szer * 0.25} y1={yc - 60} x2={xProbki + szer * 0.25 - 16 - 60 * sila} y2={yc - 60} stroke={F.accent} strokeWidth={3.5} strokeLinecap="round" />
          <polygon
            points={`${xProbki + szer * 0.25 - 26 - 60 * sila},${yc - 60} ${xProbki + szer * 0.25 - 14 - 60 * sila},${yc - 67} ${xProbki + szer * 0.25 - 14 - 60 * sila},${yc - 53}`}
            fill={F.accent}
          />
        </SvgPart>
      )}

      {/* sztabka */}
      <SvgPart id="probka" anchor={[xProbki + szer - 14, yc - 50]}>
        <rect x={xProbki} y={yc - 44} width={szer} height={88} rx={7} fill={mat.kolor} fillOpacity={0.35} stroke={mat.kolor} strokeWidth={2} />
      </SvgPart>
      <text x={xProbki + szer / 2} y={yc - 84} textAnchor="middle" fontSize={18} fontWeight={600} fill={F.text} fontFamily={FONT}>
        {mat.nazwa}
      </text>

      {/* magnesiki */}
      {mat.k > 0 && (
        <SvgPart id="magnesiki" anchor={[xProbki + szer * 0.5, yc + 50]}>
          {pozycje.map((p, i) => (
            <Igla key={i} x={xProbki + p.cm * pxCm} y={p.y} kat={katy[i]!} dl={Math.min(34, pxCm * 0.85)} />
          ))}
        </SvgPart>
      )}

      {/* bieguny sztabki */}
      {bieguny > 0 && (
        <SvgPart id="bieguny" anchor={[xProbki + 14, yc + 50]}>
          <g opacity={bieguny}>
            <text x={xProbki + 13} y={yc + 7} textAnchor="middle" fontSize={20} fontWeight={700} fill={S_SZARY} fontFamily={FONT} stroke={F.ink} strokeWidth={3} paintOrder="stroke">
              S
            </text>
            <text x={xProbki + szer - 13} y={yc + 7} textAnchor="middle" fontSize={20} fontWeight={700} fill={F.violet} fontFamily={FONT} stroke={F.ink} strokeWidth={3} paintOrder="stroke">
              N
            </text>
          </g>
        </SvgPart>
      )}

      {/* spinacze */}
      <SvgPart id="spinacze" anchor={[xProbki + szer - 52, yc + 100]}>
        {Array.from({ length: spinacze }, (_, i) => (
          <Spinacz key={i} x={xProbki + szer - 20} y={yc + 44 + i * 25} />
        ))}
        {Array.from({ length: 4 - spinacze }, (_, i) => (
          <g key={`l${i}`} transform={`rotate(90 ${xProbki + szer - 34 - i * 38} ${yc + 150})`}>
            <Spinacz x={xProbki + szer - 34 - i * 38} y={yc + 150 - 15} />
          </g>
        ))}
      </SvgPart>

      {/* opis stanu */}
      <g pointerEvents="none" fontFamily={FONT}>
        <text x={16} y={H - 46} fontSize={16} fill={F.muted}>
          {mat.k === 0 ? "brak magnesików, które mogłyby się ustawić" : M > 0.3 ? "magnesiki ustawione zgodnie" : M > 0.1 ? "magnesiki częściowo ustawione" : "magnesiki ustawione bezładnie"}
        </text>
        <text x={16} y={H - 20} fontSize={17} fontWeight={600} fill={M > 0.3 ? F.accent : F.text}>
          {mat.k === 0 ? "sztabka nie jest magnesem" : M > 0.3 ? "sztabka jest magnesem" : "sztabka nie jest magnesem"}
        </text>
      </g>

      {mat.pozostalosc > 0.2 && M > 0.2 && (!widacMagnes || odl > 60) && (
        <Btn x={W - 196} y={16} w={180} label="uderz młotkiem" on={() => setSzczyt((s) => s.map((v) => v * 0.4))} />
      )}
    </SvgStage>
  );
}
