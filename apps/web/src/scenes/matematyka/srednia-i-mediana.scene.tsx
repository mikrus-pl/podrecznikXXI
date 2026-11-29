/**
 * Średnia, mediana i ucięta oś wykresu (SVG) – lekcja „Średnia, mediana i pułapki w statystyce” (LO 1).
 *
 * Tryb „srednia” (miliarder w kawiarni): kropki na osi to osoby i ich kwoty (kropki o tej samej wartości stoją
 * jedna na drugiej). Jedną osobę – gościa – przeciąga się po osi (albo suwakiem `gosc`). Trójkąt pod osią to
 * średnia (punkt równowagi wszystkich kropek) – ucieka za gościem. Kreska pod osią to mediana (środek szeregu
 * uporządkowanego rosnąco) – stoi. Nad osią rachunek obu miar i cały szereg uporządkowany rosnąco.
 * `daleko` przenosi gościa na kwotę poza osią (miliard złotych w kawiarni) – razem z nim ucieka średnia.
 * Zestawy danych (z lekcji): kawiarnia (9 osób po 50 zł + gość), firma (4 × 5000 zł + prezes),
 * piatka (2, 3, 5, 8 i piąta liczba 90).
 *
 * Tryb „os” (ucięta oś): dwa słupki z sondażu (48% i 50% albo 49% i 51%). Suwak `start` przesuwa początek osi
 * pionowej. Nad wykresem: o ile naprawdę różnią się liczby, a ile razy wyższy jest słupek na rysunku.
 *
 * Elementy (id → YAML `parts`):
 *   tryb „srednia”: goscie, odstajacy, srednia, mediana, szereg
 *   tryb „os”:      slupki, os-pionowa, porownanie
 * Stan (`params` / `state` / `controls`):
 *   tryb ("srednia" | "os"),
 *   dane ("kawiarnia" | "firma" | "piatka"), gosc (wartość gościa), zGosciem (czy gość jest), daleko (gość poza osią),
 *   osDo (params: koniec osi, gdy lekcja potrzebuje większej kwoty – np. 80000 w zestawie „firma”; domyślnie koniec
 *   osi zestawu; podziałka rośnie w tej samej proporcji, więc kresek jest tyle samo),
 *   pokazSrednia, pokazMediane (domyślnie true),
 *   wykres ("sondaz" 48/50 | "sondaz2" 49/51), start (początek osi pionowej, w %).
 */
import { useRef, type PointerEvent } from "react";
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { FONT, P, liczba, svgPoint, useElementSize, viewWidth } from "./plansza";
import { useTween } from "./wspolne-2d";

const H = 440;
const TLO = "#0b0a17";
const NBSP = " ";

interface Zestaw {
  stali: number[];
  gosc: number;
  max: number;
  krok: number;
  tick: number;
  daleko?: number;
  zl: boolean;
}

const ZESTAWY: Record<string, Zestaw> = {
  kawiarnia: {
    stali: Array(9).fill(50),
    gosc: 1000,
    max: 1000,
    krok: 10,
    tick: 100,
    daleko: 1_000_000_000,
    zl: true,
  },
  firma: {
    stali: [5000, 5000, 5000, 5000],
    gosc: 30000,
    max: 40000,
    krok: 500,
    tick: 5000,
    zl: true,
  },
  piatka: {
    stali: [2, 3, 5, 8],
    gosc: 90,
    max: 100,
    krok: 1,
    tick: 10,
    daleko: 9_000_000,
    zl: false,
  },
};

const WYKRESY: Record<string, { a: number; b: number }> = {
  sondaz: { a: 48, b: 50 },
  sondaz2: { a: 49, b: 51 },
};

/** Liczba po polsku z odstępami co trzy cyfry (od pięciu cyfr). */
function kw(v: number): string {
  const s = liczba(v, 2);
  const neg = s.startsWith("−");
  const [ip, dp] = (neg ? s.slice(1) : s).split(",");
  const g = ip!.length > 4 ? ip!.replace(/\B(?=(\d{3})+(?!\d))/g, NBSP) : ip!;
  return (neg ? "−" : "") + g + (dp ? `,${dp}` : "");
}

/** „3 razy”, „1,3 raza”, „1 raz”. */
function razy(v: number): string {
  const r = Math.round(v * 10) / 10;
  return `${liczba(r, 1)} ${Number.isInteger(r) ? (r === 1 ? "raz" : "razy") : "raza"}`;
}

/** Rozmiar czcionki, przy którym napis zmieści się w szerokości `w` (przybliżenie szerokości znaku). */
const fit = (t: string, base: number, w: number) => Math.min(base, w / (t.length * 0.56));

export default function SredniaIMediana() {
  const tryb = String(useSceneValue("tryb", "srednia")) === "os" ? "os" : "srednia";
  return tryb === "os" ? <UcietaOs /> : <Kawiarnia />;
}

/* ───────────────────────── tryb A: średnia i mediana ───────────────────────── */

function Kawiarnia() {
  const scene = useScene();
  const klucz = String(useSceneValue("dane", "kawiarnia"));
  const Z0 = ZESTAWY[klucz] ?? ZESTAWY.kawiarnia!;
  const osDoRaw = Number(useSceneValue("osDo", Z0.max));
  const osDo = Number.isFinite(osDoRaw) && osDoRaw > 0 ? osDoRaw : Z0.max;
  const Z: Zestaw = osDo === Z0.max ? Z0 : { ...Z0, max: osDo, tick: (Z0.tick * osDo) / Z0.max };
  const zGosciem = !!useSceneValue("zGosciem", true);
  const dalekoRaw = !!useSceneValue("daleko", false);
  const daleko = zGosciem && dalekoRaw && Z.daleko !== undefined;
  const goscRaw = Number(useSceneValue("gosc", Z.gosc));
  const goscBlisko = Math.min(Z.max, Math.max(0, Number.isFinite(goscRaw) ? goscRaw : Z.gosc));
  const gosc = daleko ? Z.daleko! : goscBlisko;
  const pokazSr = !!useSceneValue("pokazSrednia", true);
  const pokazMe = !!useSceneValue("pokazMediane", true);
  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const W = viewWidth(size, H, 440, 900);
  const narrow = W < 640;
  const dragging = useRef(false);

  const wartosci = zGosciem ? [...Z.stali, gosc] : [...Z.stali];
  const n = wartosci.length;
  const suma = wartosci.reduce((s, v) => s + v, 0);
  const srednia = suma / n;
  const posort = [...wartosci].sort((a, b) => a - b);
  const parzysta = n % 2 === 0;
  const i1 = parzysta ? n / 2 - 1 : (n - 1) / 2;
  const i2 = parzysta ? n / 2 : i1;
  const mediana = (posort[i1]! + posort[i2]!) / 2;
  const jedn = Z.zl ? " zł" : "";

  /* rachunek średniej */
  const wszyscyRowni = Z.stali.every((v) => v === Z.stali[0]);
  const czescStali = wszyscyRowni ? `${Z.stali.length} · ${kw(Z.stali[0]!)}` : Z.stali.map(kw).join(" + ");
  const licznik = zGosciem ? `(${czescStali} + ${kw(gosc)})` : wszyscyRowni ? czescStali : `(${czescStali})`;
  const txtSr = `średnia = ${licznik} : ${n} = ${kw(srednia)}${jedn}`;
  const txtMe = parzysta
    ? `mediana = (${kw(posort[i1]!)} + ${kw(posort[i2]!)}) : 2 = ${kw(mediana)}${jedn}${narrow ? "" : `   (${i1 + 1}. i ${i2 + 1}. liczba)`}`
    : `mediana = ${i1 + 1}. liczba w szeregu = ${kw(mediana)}${jedn}`;

  /* oś */
  const L = narrow ? 34 : 56;
  const R = W - (narrow ? 30 : 48);
  const RA = daleko ? R - 54 : R; // przy kwocie poza osią – przerwa na końcu osi
  const AY = 296;
  const X = (v: number) => L + (Math.min(v, Z.max) / Z.max) * (RA - L);
  const XP = (v: number) => (v > Z.max ? R - 6 : X(v)); // punkt poza osią rysujemy za przerwą
  const ticks: number[] = [];
  for (let t = 0; t <= Z.max + 1e-9; t += Z.tick) ticks.push(t);
  const ticksPokaz = (RA - L) / ticks.length < (narrow ? 44 : 50) ? ticks.filter((_, i) => i % 2 === 0) : ticks;

  /* kropki: ta sama wartość = stos */
  const R0 = narrow ? 9 : 8.5;
  const DY = R0 * 2 + 2;
  // kropki bliżej siebie niż średnica stają jedna na drugiej (jak w diagramie kropkowym)
  const zajete: { x: number; k: number }[] = [];
  const poziom = (x: number) => {
    let k = 0;
    while (zajete.some((z) => z.k === k && Math.abs(z.x - x) < R0 * 2 + 1)) k++;
    zajete.push({ x, k });
    return k;
  };
  const kropki = [...Z.stali].sort((a, b) => a - b).map((v) => ({ v, k: poziom(X(v)) }));
  const najwyzej = Math.max(...kropki.map((d) => d.k));
  const goscK = zGosciem ? poziom(XP(gosc)) : 0;
  const goscY = AY - 12 - goscK * DY;
  const goscBok = goscK > 3; // wysoko na stosie – podpis z boku, żeby nie wchodził na szereg

  /* przeciąganie gościa */
  const setG = (cx: number, cy: number) => {
    const p = svgPoint(svgRef.current, cx, cy);
    if (!p) return;
    const raw = ((p.x - L) / (RA - L)) * Z.max;
    const v = Math.min(Z.max, Math.max(0, Math.round(raw / Z.krok) * Z.krok));
    if (dalekoRaw) scene.setValue("daleko", false);
    if (v !== goscRaw) scene.setValue("gosc", v);
  };
  const drag = {
    onPointerDown: (e: PointerEvent<SVGElement>) => {
      e.stopPropagation();
      dragging.current = true;
      (e.currentTarget as Element).setPointerCapture?.(e.pointerId);
      setG(e.clientX, e.clientY);
    },
    onPointerMove: (e: PointerEvent<SVGElement>) => dragging.current && setG(e.clientX, e.clientY),
    onPointerUp: () => (dragging.current = false),
    onPointerCancel: () => (dragging.current = false),
    onClick: (e: { stopPropagation: () => void }) => e.stopPropagation(),
  };

  /* znaczniki pod osią */
  const xSr = XP(srednia);
  const xMe = XP(mediana);
  const clampLab = (x: number, half: number) => Math.min(W - 10 - half, Math.max(10 + half, x));
  const labMe = `mediana ${kw(mediana)}${jedn}`;
  const labSr = `średnia ${kw(srednia)}${jedn}${srednia > Z.max ? " →" : ""}`;
  const fsLab = narrow ? 18 : 17;
  const halfW = (t: string) => (t.length * fsLab * 0.56) / 2;
  const fsHead = narrow ? 19 : 18;

  const lam = (t: string) => {
    if (fit(t, fsHead, W - 20) >= fsHead - 0.5) return [t];
    const i = t.lastIndexOf(" = ");
    return i > 0 ? [t.slice(0, i), t.slice(i + 1)] : [t];
  };
  const naglowek = [...(pokazSr ? lam(txtSr).map((t) => ({ t, c: P.y })) : []), ...(pokazMe ? lam(txtMe).map((t) => ({ t, c: P.x })) : [])];
  const ySz = 30 + Math.max(2, naglowek.length) * 28 + 6;

  /* szereg uporządkowany */
  const szeregT = posort.map(kw).join("  ");
  const fsSz = fit(szeregT, narrow ? 17 : 16, W - 24);

  return (
    <SvgStage ref={svgRef} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Średnia ${kw(srednia)}, mediana ${kw(mediana)}`} style={{ touchAction: "none" }}>
      {/* rachunki (za długi wiersz łamiemy przed ostatnim „=”) */}
      <g fontFamily={FONT} pointerEvents="none" textAnchor="middle" fontWeight={700}>
        {naglowek.map((l, i) => (
          <text key={i} x={W / 2} y={30 + i * 28} fontSize={fit(l.t, fsHead, W - 20)} fill={l.c}>
            {l.t}
          </text>
        ))}
      </g>

      {/* szereg uporządkowany rosnąco – środkowe liczby wyróżnione */}
      <SvgPart id="szereg" anchor={[W - 22, ySz - 6]}>
        <text x={W / 2} y={ySz} textAnchor="middle" fontSize={fsSz} fill={P.muted} fontFamily={FONT} pointerEvents="none">
          {posort.map((v, i) => {
            const srodek = pokazMe && (i === i1 || i === i2);
            return (
              <tspan key={i} fill={srodek ? P.x : P.muted} fontWeight={srodek ? 700 : 400}>
                {(i ? "  " : "") + kw(v)}
              </tspan>
            );
          })}
        </text>
      </SvgPart>

      {/* oś */}
      <g pointerEvents="none" fontFamily={FONT}>
        <line x1={L - 10} x2={RA + 10} y1={AY} y2={AY} stroke={P.line} strokeWidth={2.5} />
        {daleko ? (
          <>
            <path d={`M${RA + 14},${AY + 9} l8,-18 M${RA + 22},${AY + 9} l8,-18`} stroke={P.line} strokeWidth={2} />
            <line x1={RA + 32} x2={R + 12} y1={AY} y2={AY} stroke={P.line} strokeWidth={2.5} />
            <path d={`M${R + 20},${AY} l-12,-6 v12 Z`} fill={P.line} />
          </>
        ) : (
          <path d={`M${RA + 20},${AY} l-12,-6 v12 Z`} fill={P.line} />
        )}
        {ticks.map((t) => (
          <line key={t} x1={X(t)} x2={X(t)} y1={AY - 5} y2={AY + 5} stroke={P.line} strokeWidth={1.5} />
        ))}
        {ticksPokaz
          .filter((t) => !(pokazSr && Math.abs(X(t) - xSr) < 30) && !(pokazMe && Math.abs(X(t) - xMe) < 18))
          .map((t) => (
            <text key={t} x={X(t)} y={AY + 24} textAnchor="middle" fontSize={narrow ? 15 : 14} fill={P.dim}>
              {kw(t)}
            </text>
          ))}
      </g>

      {/* stali bywalcy */}
      <SvgPart id="goscie" anchor={[X(Z.stali[0]!) + 30, AY - 14 - najwyzej * DY]}>
        {kropki.map(({ v, k }, i) => (
          <circle key={i} cx={X(v)} cy={AY - 12 - k * DY} r={R0} fill={P.text} fillOpacity={0.85} stroke={TLO} strokeWidth={1.5} pointerEvents="none" />
        ))}
      </SvgPart>

      {/* gość (wartość odstająca) */}
      {zGosciem && (
        <SvgPart id="odstajacy" anchor={goscBok ? [XP(gosc) - 26, goscY] : [Math.min(R - 20, XP(gosc) + 6), goscY - 50]}>
          <rect x={L - 10} y={AY - 40} width={RA - L + 20} height={60} fill="transparent" style={{ cursor: "ew-resize" }} {...drag} />
          <circle cx={XP(gosc)} cy={goscY} r={R0 + 2} fill={P.accent} stroke={TLO} strokeWidth={2} pointerEvents="none" />
          <circle cx={XP(gosc)} cy={goscY} r={24} fill="transparent" style={{ cursor: "grab" }} {...drag} />
          <text
            x={goscBok ? XP(gosc) + R0 + 10 : clampLab(XP(gosc), halfW(kw(gosc) + jedn) * 0.9)}
            y={goscBok ? goscY : goscY - 20}
            dy={goscBok ? "0.36em" : undefined}
            textAnchor={goscBok ? "start" : "middle"}
            fontSize={narrow ? 17 : 16}
            fontWeight={700}
            fill={P.accent}
            fontFamily={FONT}
            pointerEvents="none"
          >
            {kw(gosc)}
            {jedn}
          </text>
        </SvgPart>
      )}

      {/* mediana: kreska pod osią */}
      {pokazMe && (
        <SvgPart id="mediana" anchor={[clampLab(xMe, halfW(labMe)) + halfW(labMe) + 14, AY + 58]}>
          <g pointerEvents="none">
            <line x1={xMe} x2={xMe} y1={AY - 4} y2={AY + 42} stroke={P.x} strokeWidth={3} />
            <text x={clampLab(xMe, halfW(labMe))} y={AY + 62} textAnchor="middle" fontSize={fsLab} fontWeight={700} fill={P.x} fontFamily={FONT}>
              {labMe}
            </text>
          </g>
        </SvgPart>
      )}

      {/* średnia: punkt równowagi (trójkąt) */}
      {pokazSr && (
        <SvgPart id="srednia" anchor={[Math.min(W - 24, clampLab(xSr, halfW(labSr)) + halfW(labSr) + 14), AY + 104]}>
          <g pointerEvents="none">
            <path d={`M${xSr},${AY + 3} l-11,20 h22 Z`} fill={P.y} />
            <line x1={xSr} x2={xSr} y1={AY + 23} y2={AY + 84} stroke={P.y} strokeWidth={2} strokeDasharray="4 4" />
            <text x={clampLab(xSr, halfW(labSr))} y={AY + 108} textAnchor="middle" fontSize={fsLab} fontWeight={700} fill={P.y} fontFamily={FONT}>
              {labSr}
            </text>
          </g>
        </SvgPart>
      )}
    </SvgStage>
  );
}

/* ───────────────────────── tryb B: ucięta oś ───────────────────────── */

function UcietaOs() {
  const scene = useScene();
  const D = WYKRESY[String(useSceneValue("wykres", "sondaz"))] ?? WYKRESY.sondaz!;
  const start = Math.min(D.b - 0.5, Math.max(0, Number(useSceneValue("start", 0)) || 0));
  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const W = viewWidth(size, H, 440, 900);
  const narrow = W < 640;
  const s0 = useTween([start], 6, scene.motion > 0)[0] ?? start;

  const top = D.b + (D.b - s0) * 0.14;
  const cx0 = narrow ? 58 : 84;
  const cx1 = W - (narrow ? 20 : 40);
  const cTop = narrow ? 112 : 108;
  const cBot = H - 48;
  const Y = (v: number) => cBot - ((Math.max(v, s0) - s0) / (top - s0)) * (cBot - cTop);
  const zakres = D.b - start;
  const krok = [0.5, 1, 2, 5, 10].find((k) => zakres / k <= 6) ?? 10;
  const ticks: number[] = [];
  for (let t = Math.ceil(start / krok - 1e-9) * krok; t <= D.b + 1e-9; t += krok) ticks.push(Math.round(t * 10) / 10);
  const ucieta = start > 0;

  const naprawde = D.b / D.a;
  const ha = D.a - start;
  const naRys = ha > 0 ? (D.b - start) / ha : Infinity;
  const pct = (v: number) => `${liczba(v, 1)}%`;
  const t1 = narrow
    ? `naprawdę: ${liczba(D.b)} : ${liczba(D.a)} ≈ ${liczba(naprawde, 2)} (różnica ${liczba(D.b - D.a)} pkt)`
    : `naprawdę: ${liczba(D.b)} : ${liczba(D.a)} ≈ ${liczba(naprawde, 2)} – różnica ${liczba(D.b - D.a)} pkt proc.`;
  const t2 = !ucieta
    ? "oś od zera – rysunek mówi prawdę"
    : Number.isFinite(naRys)
      ? `na rysunku: ${liczba(D.b - start, 1)} : ${liczba(ha, 1)} – słupek B ${razy(naRys)} wyższy!`
      : "na rysunku słupek A w ogóle zniknął!";
  const fsT = narrow ? 19 : 18;

  const groupW = (cx1 - cx0) / 2;
  const barW = Math.min(narrow ? 90 : 130, groupW * 0.55);
  const bars = [
    { nazwa: "partia A", v: D.a, kolor: P.x },
    { nazwa: "partia B", v: D.b, kolor: P.y },
  ];

  return (
    <SvgStage ref={svgRef} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Słupki ${pct(D.a)} i ${pct(D.b)}, oś od ${pct(start)}`}>
      <SvgPart id="porownanie" anchor={[W - 24, 22]}>
        <g fontFamily={FONT} pointerEvents="none" textAnchor="middle">
          <text x={W / 2} y={30} fontSize={fit(t1, fsT, W - 24)} fill={P.text}>
            {t1}
          </text>
          <text x={W / 2} y={60} fontSize={fit(t2, fsT, W - 24)} fontWeight={700} fill={ucieta ? P.warn : P.accent}>
            {t2}
          </text>
        </g>
      </SvgPart>

      <SvgPart id="os-pionowa" anchor={[cx0 - 26, cTop - 16]}>
        <g fontFamily={FONT} pointerEvents="none">
          {ticks.map((t) => (
            <g key={t}>
              <line x1={cx0} y1={Y(t)} x2={cx1} y2={Y(t)} stroke={P.text} strokeOpacity={0.08} />
              <text
                x={cx0 - 8}
                y={Y(t)}
                dy="0.36em"
                textAnchor="end"
                fontSize={narrow ? 16 : 15}
                fill={Math.abs(t - start) < 1e-6 && ucieta ? P.warn : P.muted}
                fontWeight={Math.abs(t - start) < 1e-6 && ucieta ? 700 : 400}
              >
                {pct(t)}
              </text>
            </g>
          ))}
          {ucieta && ticks[0] !== start && (
            <text x={cx0 - 8} y={cBot} dy="0.36em" textAnchor="end" fontSize={narrow ? 16 : 15} fontWeight={700} fill={P.warn}>
              {pct(start)}
            </text>
          )}
          <line x1={cx0} y1={cTop - 8} x2={cx0} y2={cBot} stroke={ucieta ? P.warn : P.line} strokeWidth={2} />
          <line x1={cx0} y1={cBot} x2={cx1} y2={cBot} stroke={P.line} strokeWidth={2} />
          {ucieta && <path d={`M${cx0 - 9},${cBot - 12} l6,-5 l6,5 l6,-5`} fill="none" stroke={P.warn} strokeWidth={2.4} />}
          {ucieta && (
            <text x={cx0 + 10} y={cTop - 18} fontSize={narrow ? 17 : 15} fill={P.warn}>
              oś zaczyna się od {pct(start)}, nie od 0!
            </text>
          )}
        </g>
      </SvgPart>

      <SvgPart id="slupki" anchor={[cx0 + groupW * 1.5 + barW / 2 + 16, Y(D.b) + 10]}>
        {bars.map((b, i) => {
          const x = cx0 + groupW * (i + 0.5) - barW / 2;
          const hgt = Math.max(0, cBot - Y(b.v));
          return (
            <g key={b.nazwa} fontFamily={FONT} pointerEvents="none">
              <rect x={x} y={Y(b.v)} width={barW} height={hgt} rx={4} fill={b.kolor} fillOpacity={0.75} />
              <text x={x + barW / 2} y={Y(b.v) - 10} textAnchor="middle" fontSize={narrow ? 21 : 19} fontWeight={700} fill={b.kolor}>
                {hgt < 1 ? "?" : pct(b.v)}
              </text>
              <text x={x + barW / 2} y={cBot + 26} textAnchor="middle" fontSize={narrow ? 18 : 16} fill={P.muted}>
                {b.nazwa}
              </text>
            </g>
          );
        })}
      </SvgPart>
    </SvgStage>
  );
}
