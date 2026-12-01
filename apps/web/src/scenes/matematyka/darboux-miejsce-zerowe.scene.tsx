// zespół: mlo
/**
 * Własność Darboux i miejsce zerowe (SVG) – lekcja LO 4, zakres rozszerzony, „Ciągłość funkcji i własność Darboux”.
 *
 * Wykres funkcji (`funkcja`) na tle osi x. Końce przedziału [a, b] (suwaki `a`, `b`) z wartościami f(a), f(b) –
 * dodatnia wartość w akcencie, ujemna w błękicie. Nad wykresem warunek: czy f jest ciągła na [a, b] (przerwy
 * z modelu) i czy f(a)·f(b) < 0, oraz wniosek z własności Darboux. Miejsca zerowe w (a, b) są policzone
 * numerycznie i zaznaczone dopiero wtedy, gdy `zera: true` (żeby nie zdradzać odpowiedzi). Połowienie (`krok`
 * 0–8): kolejne środki przedziału i znak wartości w środku; zostaje połowa, na której końcach znaki są różne.
 * Bieżący przedział to gruba kreska na osi, pod wykresem – zapis ostatniego kroku. Dla funkcji nieciągłej połowienie
 * zbiega do punktu przerwy, a nie do miejsca zerowego.
 *
 * Funkcje (`funkcja`):
 *   "wielomian"  f(x) = x³ + x − 1 (widok −0,5…1,5; zero ≈ 0,682),
 *   "trzy"       f(x) = x³ − 3x + 1 (widok −2,2…2,2; trzy miejsca zerowe),
 *   "skok"       f(x) = x − 2 dla x < 1 i f(x) = x dla x ≥ 1 (skok w x = 1, brak miejsca zerowego),
 *   "hiperbola"  f(x) = 1/x (nieokreślona w 0, brak miejsca zerowego).
 *
 * Elementy (id → YAML `parts`): "wykres", "konce", "warunek", "zero", "polowienie", "przerwa".
 * Stan (`params` / `state` / `controls`): funkcja, a, b (końce przedziału), krok (0–8), zera (bool, domyślnie false).
 */
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { FONT, P, liczba, useElementSize, viewWidth } from "./plansza";
import { useTween } from "./wspolne-2d";
import { Label } from "./trygonometria-trojkata-wspolne";
import { Siatka, clamp, krokPodzialki, num, osie, useClipId } from "./wykladnicza-hiperbola-i-ciagi-wspolne";

const EPS = 1e-12;

interface Funkcja {
  wzor: string[];
  f: (x: number) => number;
  /** punkty nieciągłości (albo spoza dziedziny) */
  przerwy: number[];
  /** wartości graniczne dla rysowania skoku: [x, lewa granica, wartość] */
  skoki?: { x: number; lewa: number; wart: number }[];
  widok: [number, number, number, number];
}

const FUNKCJE: Record<string, Funkcja> = {
  wielomian: { wzor: ["f(x) = x³ + x − 1"], f: (x) => x ** 3 + x - 1, przerwy: [], widok: [-0.5, 1.5, -2, 2.5] },
  trzy: { wzor: ["f(x) = x³ − 3x + 1"], f: (x) => x ** 3 - 3 * x + 1, przerwy: [], widok: [-2.2, 2.2, -3, 4] },
  skok: {
    wzor: ["f(x) = x − 2 dla x < 1", "f(x) = x dla x ≥ 1"],
    f: (x) => (x < 1 ? x - 2 : x),
    przerwy: [1],
    skoki: [{ x: 1, lewa: -1, wart: 1 }],
    widok: [-0.4, 2.4, -2.5, 2.5],
  },
  hiperbola: { wzor: ["f(x) = 1/x"], f: (x) => 1 / x, przerwy: [0], widok: [-1.4, 1.4, -4, 4] },
};

const zn = (v: number) => (Math.abs(v) < 1e-12 ? 0 : v > 0 ? 1 : -1);
const fmt = (v: number) => (Number.isFinite(v) ? liczba(v, Math.abs(v) < 10 ? 3 : 2) : "—");

export default function DarbouxMiejsceZerowe() {
  const scene = useScene();
  const fKey = String(useSceneValue("funkcja", "wielomian"));
  const F = FUNKCJE[fKey] ?? FUNKCJE.wielomian!;
  const [xmin, xmax, ymin, ymax] = F.widok;
  const aIn = clamp(num(useSceneValue<unknown>("a", 0), 0), xmin, xmax);
  const bIn = clamp(num(useSceneValue<unknown>("b", 1), 1), xmin, xmax);
  const krok = clamp(Math.round(num(useSceneValue<unknown>("krok", 0), 0)), 0, 8);
  const zera = useSceneValue<unknown>("zera", false) === true;
  const clipId = useClipId("drb");

  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const narrow = size.w > 0 && size.w < 440;
  const H = narrow ? Math.round(clamp(size.h || 440, 400, 460)) : 470;
  const W = viewWidth(size, H, 330, 900);
  const fs = narrow ? 14 : 15;

  const [aS, bS] = useTween([aIn, bIn], 8, scene.motion > 0) as [number, number];

  /* ── analiza z wartości docelowych ── */
  const a = Math.min(aIn, bIn);
  const b = Math.max(aIn, bIn);
  const okPrzedzial = b - a > 1e-9;
  const przerwaW = F.przerwy.filter((p) => p >= a - 1e-9 && p <= b + 1e-9);
  const ciagla = przerwaW.length === 0;
  const fa = F.f(a);
  const fb = F.f(b);
  const okKonce = Number.isFinite(fa) && Number.isFinite(fb);
  const zmiana = okKonce && zn(fa) * zn(fb) < 0;

  /* miejsca zerowe w (a, b) – skanowanie i połowienie na kawałkach ciągłych */
  const zeraList: number[] = [];
  if (okPrzedzial) {
    const N = 600;
    let px = a;
    let pv = F.f(a);
    for (let i = 1; i <= N; i++) {
      const x = a + ((b - a) * i) / N;
      const v = F.f(x);
      const przezPrzerwe = F.przerwy.some((p) => p > px - 1e-12 && p <= x + 1e-12);
      if (!przezPrzerwe && Number.isFinite(v) && Number.isFinite(pv)) {
        if (Math.abs(v) < EPS) zeraList.push(x);
        else if (zn(v) * zn(pv) < 0) {
          let lo = px;
          let hi = x;
          for (let t = 0; t < 60; t++) {
            const m = (lo + hi) / 2;
            if (zn(F.f(m)) === zn(F.f(lo))) lo = m;
            else hi = m;
          }
          zeraList.push((lo + hi) / 2);
        }
      }
      px = x;
      pv = v;
    }
  }

  /* połowienie */
  const kroki: { lo: number; hi: number; m: number; fm: number }[] = [];
  let lo = a;
  let hi = b;
  if (okPrzedzial && okKonce && zmiana) {
    for (let i = 0; i < krok; i++) {
      const m = (lo + hi) / 2;
      const fm = F.f(m);
      kroki.push({ lo, hi, m, fm });
      if (!Number.isFinite(fm) || zn(fm) === 0) break;
      if (zn(fm) === zn(F.f(lo))) lo = m;
      else hi = m;
    }
  }

  /* ── układ ── */
  const rowH = narrow ? 20 : 22;
  const wzorW = F.wzor.length;
  const top = (narrow ? 8 : 10) + (wzorW + 2) * rowH;
  const dol = narrow ? 52 : 46;
  // odstęp pod nagłówkiem: strzałka osi y i jej podpis wystają ponad wykres i nachodziły na ostatni wiersz
  const box = { x: narrow ? 12 : 16, y: top + 16, w: 0, h: 0 };
  box.w = W - box.x - (narrow ? 22 : 28);
  box.h = H - box.y - dol - 8;
  const o = osie(box, xmin, xmax, ymin, ymax, false);
  const { X, Y } = o;
  const kx = krokPodzialki(xmax - xmin, narrow ? 6 : 12);
  const ky = krokPodzialki(ymax - ymin, narrow ? 6 : 9);
  const y0 = clamp(Y(0), box.y, box.y + box.h);

  /* wykres – kawałki między przerwami */
  const brk = [xmin, ...F.przerwy.filter((p) => p > xmin && p < xmax).sort((p, q) => p - q), xmax];
  const sciezki: string[] = [];
  for (let i = 0; i + 1 < brk.length; i++) {
    const p = brk[i]! + (i > 0 ? 1e-4 : 0);
    const q = brk[i + 1]! - (i + 1 < brk.length - 1 ? 1e-4 : 0);
    let d = "";
    const n = 260;
    for (let t = 0; t <= n; t++) {
      const x = p + ((q - p) * t) / n;
      const v = clamp(F.f(x), ymin - 30, ymax + 30);
      d += `${t ? "L" : "M"}${X(x).toFixed(1)},${Y(v).toFixed(1)}`;
    }
    sciezki.push(d);
  }

  /* teksty */
  const warunekT = !okPrzedzial
    ? { t: "ustaw a < b", c: P.warn }
    : !okKonce
      ? { t: "koniec przedziału poza dziedziną", c: P.warn }
      : !ciagla
        ? { t: `brak ciągłości na [a, b]: przerwa w x = ${liczba(przerwaW[0]!, 2)}`, c: P.warn }
        : { t: `f ciągła na [a, b], f(a) ${fa < 0 ? "<" : fa > 0 ? ">" : "="} 0, f(b) ${fb < 0 ? "<" : fb > 0 ? ">" : "="} 0`, c: P.text };
  const wniosekT = !okPrzedzial || !okKonce
    ? { t: "", c: P.muted }
    : zn(fa) === 0 || zn(fb) === 0
      ? { t: "miejsce zerowe na końcu przedziału", c: P.accent }
      : !zmiana
        ? { t: "ten sam znak na końcach – brak wniosku", c: P.muted }
        : ciagla
          ? { t: "⇒ istnieje c ∈ (a, b): f(c) = 0", c: P.accent }
          : { t: `bez ciągłości – ${zeraList.length ? "zero jest, ale nie musiało" : "tu zera nie ma"}`, c: P.warn };

  const ost = kroki[kroki.length - 1];
  const polowienieT = !kroki.length
    ? zmiana
      ? "połowienie: przesuń suwak „krok”"
      : ""
    : `krok ${kroki.length}: m = ${fmt(ost!.m)}, f(m) ${zn(ost!.fm) > 0 ? ">" : zn(ost!.fm) < 0 ? "<" : "="} 0 → [${fmt(lo)}; ${fmt(hi)}]`;
  const polowienieT2 = kroki.length && !ciagla ? "przedziały zbiegają do przerwy, nie do zera" : kroki.length ? `długość przedziału: ${fmt(hi - lo)}` : "";

  return (
    <SvgStage ref={svgRef} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`${F.wzor.join(", ")} na przedziale [${liczba(a, 2)}, ${liczba(b, 2)}]`}>
      <defs>
        <clipPath id={clipId}>
          <rect x={box.x} y={box.y} width={box.w} height={box.h} />
        </clipPath>
      </defs>

      <g fontFamily={FONT} pointerEvents="none">
        {F.wzor.map((t, i) => (
          <text key={i} x={14} y={(narrow ? 8 : 10) + (i + 1) * rowH - 4} fontSize={fs + 1} fontWeight={700} fill={P.text}>
            {t}
            {i === 0 && <tspan fill={P.muted} fontWeight={500} fontSize={fs}>{`   [a, b] = [${liczba(a, 2)}; ${liczba(b, 2)}]`}</tspan>}
          </text>
        ))}
      </g>
      <SvgPart id="warunek" anchor={[W - 24, (narrow ? 8 : 10) + (wzorW + 1) * rowH - 8]}>
        <g fontFamily={FONT} pointerEvents="none">
          <text x={14} y={(narrow ? 8 : 10) + (wzorW + 1) * rowH - 4} fontSize={fs} fontWeight={600} fill={warunekT.c}>
            {warunekT.t}
          </text>
          <text x={14} y={(narrow ? 8 : 10) + (wzorW + 2) * rowH - 4} fontSize={fs} fontWeight={700} fill={wniosekT.c}>
            {wniosekT.t}
          </text>
        </g>
      </SvgPart>

      <Siatka o={o} krokX={kx} krokY={ky} fs={fs - 1} />

      <g clipPath={`url(#${clipId})`}>
        {/* przedział [a, b] w tle */}
        {okPrzedzial && <rect x={X(Math.min(aS, bS))} y={box.y} width={Math.abs(X(bS) - X(aS))} height={box.h} fill={P.text} fillOpacity={0.04} pointerEvents="none" />}

        <SvgPart id="wykres" anchor={[X(xmax - (xmax - xmin) * 0.1), Y(clamp(F.f(xmax - (xmax - xmin) * 0.1), ymin + 0.3, ymax - 0.3)) - 20]}>
          {sciezki.map((d, i) => (
            <path key={i} d={d} fill="none" stroke={P.text} strokeWidth={3} strokeLinejoin="round" />
          ))}
        </SvgPart>

        <SvgPart id="przerwa" anchor={F.przerwy[0] != null ? [X(F.przerwy[0]) + 22, box.y + 22] : [box.x + 30, box.y + 30]}>
          {F.przerwy.map((p) => (
            <g key={p} pointerEvents="none">
              <line x1={X(p)} y1={box.y} x2={X(p)} y2={box.y + box.h} stroke={P.warn} strokeWidth={1.4} strokeDasharray="5 6" strokeOpacity={0.7} />
            </g>
          ))}
          {(F.skoki ?? []).map((s) => (
            <g key={s.x} pointerEvents="none">
              <circle cx={X(s.x)} cy={Y(s.lewa)} r={6} fill="#0b0a1c" stroke={P.text} strokeWidth={2.4} />
              <circle cx={X(s.x)} cy={Y(s.wart)} r={6} fill={P.text} />
            </g>
          ))}
        </SvgPart>

        {/* połowienie: środki i bieżący przedział */}
        <SvgPart id="polowienie" anchor={[X((lo + hi) / 2), y0 + 24]}>
          <g pointerEvents="none">
            {kroki.map((k, i) => (
              <g key={i}>
                <line x1={X(k.m)} y1={y0 - 7} x2={X(k.m)} y2={y0 + 7} stroke={zn(k.fm) > 0 ? P.accent : P.x} strokeWidth={2} />
                {(i === kroki.length - 1 || !narrow) && (
                  <circle cx={X(k.m)} cy={Y(clamp(k.fm, ymin, ymax))} r={4} fill={zn(k.fm) > 0 ? P.accent : P.x} />
                )}
              </g>
            ))}
            {kroki.length > 0 && <line x1={X(lo)} y1={y0} x2={X(hi)} y2={y0} stroke={P.accent} strokeWidth={6} strokeLinecap="round" />}
          </g>
        </SvgPart>

        <SvgPart id="zero" anchor={zeraList[0] != null ? [X(zeraList[0]) + 20, y0 - 22] : [box.x + 40, y0 - 22]}>
          {zera &&
            zeraList.map((z, i) => (
              <g key={i} pointerEvents="none">
                <circle cx={X(z)} cy={y0} r={7} fill="none" stroke={P.accent} strokeWidth={2.6} />
                <Label x={X(z)} y={y0 - 18} size={fs - 1} color={P.accent}>
                  {`c ≈ ${liczba(z, 3)}`}
                </Label>
              </g>
            ))}
        </SvgPart>
      </g>

      {/* końce przedziału */}
      <SvgPart id="konce" anchor={[X(bS) + 24, Y(clamp(F.f(bS), ymin, ymax)) - 6]}>
        <g pointerEvents="none">
          {[
            { x: aS, n: "a" },
            { x: bS, n: "b" },
          ].map((e) => {
            const v = F.f(e.x);
            const ok = Number.isFinite(v);
            const vy = ok ? clamp(v, ymin, ymax) : 0;
            const kol = !ok ? P.warn : v > 0 ? P.accent : v < 0 ? P.x : P.text;
            return (
              <g key={e.n}>
                <line x1={X(e.x)} y1={y0} x2={X(e.x)} y2={Y(vy)} stroke={kol} strokeWidth={2} strokeDasharray="4 4" />
                {ok && <circle cx={X(e.x)} cy={Y(vy)} r={6.5} fill={kol} stroke="#0b0a1c" strokeWidth={2} />}
                <Label x={X(e.x)} y={y0 + (v > 0 ? 18 : -16)} size={fs} color={kol} weight={700}>
                  {e.n}
                </Label>
                {ok && (
                  <Label x={X(e.x) + (e.n === "a" ? -10 : 10)} y={Y(vy) + (v > 0 ? -14 : 14)} size={fs - 1} color={kol} anchor={e.n === "a" ? "end" : "start"}>
                    {`f(${e.n}) = ${fmt(v)}`}
                  </Label>
                )}
              </g>
            );
          })}
        </g>
      </SvgPart>

      <g fontFamily={FONT} pointerEvents="none">
        <text x={14} y={H - (polowienieT2 ? 28 : 12)} fontSize={fs - 1} fill={P.muted}>
          {polowienieT}
        </text>
        {polowienieT2 && (
          <text x={14} y={H - 8} fontSize={fs - 1} fill={!ciagla ? P.warn : P.muted}>
            {polowienieT2}
          </text>
        )}
      </g>
    </SvgStage>
  );
}
