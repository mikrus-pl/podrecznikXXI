/**
 * Wyłączanie czynnika przed znak pierwiastka i włączanie pod pierwiastek – klocki czynników (SVG).
 *
 * Wyłączanie (`kierunek: wylacz`): liczba pod pierwiastkiem rozpada się na klocki – czynniki pierwsze. Jednakowe klocki
 * łączą się w pary (dla ∛ – w trójki); każda para (trójka) wychodzi przed znak pierwiastka jako JEDEN klocek,
 * samotne klocki zostają pod znakiem. Na końcu klocki przed znakiem i pod znakiem mnożymy.
 * Włączanie (`kierunek: wlacz`): liczba sprzed pierwiastka wchodzi pod znak jako para (trójka) jednakowych klocków,
 * a potem wszystko pod znakiem mnożymy.
 *
 * Elementy (id → YAML `parts`): zapis, znak, czynnik, grupa, przed, reszta.
 * Stan (`params` / `state` / `controls`):
 *   kierunek ("wylacz" | "wlacz"), stopien (2 | 3),
 *   wyłączanie: liczba (2–999), etap 0–4 (0 liczba, 1 rozkład, 2 pary/trójki, 3 wyjście przed znak, 4 wynik),
 *   włączanie: para ("przed,pod" albo "przed,pod,stopien", np. "3,5"), etap 0–2 (0 zapis, 1 wejście pod znak, 2 wynik).
 */
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { FONT, P, sup, useElementSize, viewWidth } from "./plansza";
import { useTween } from "./wspolne-2d";
import { Naglowek, znakP, type Linia } from "./pierwiastek-kwadrat-i-szacowanie-wspolne";

const H = 340;
const HOOK = 32; // szerokość „haczyka” znaku pierwiastka

interface Cz {
  v: number;
  g: number; // numer pary/trójki albo −1 (samotny czynnik)
}

/** Czynniki pierwsze liczby n, pogrupowane w pary (st = 2) albo trójki (st = 3). */
function rozklad(n: number, st: number): { cz: Cz[]; G: number } {
  const cz: Cz[] = [];
  let G = 0;
  let rest = n;
  for (let p = 2; rest > 1; p++) {
    let k = 0;
    while (rest % p === 0) {
      rest /= p;
      k++;
    }
    for (let j = 0; j < Math.floor(k / st); j++, G++) for (let i = 0; i < st; i++) cz.push({ v: p, g: G });
    for (let j = 0; j < k % st; j++) cz.push({ v: p, g: -1 });
    if (p * p > rest && rest > 1) {
      cz.push({ v: rest, g: -1 });
      rest = 1;
    }
  }
  return { cz, G };
}

function uklad(cz: Cz[], G: number, etap: number, W: number, Bw: number, gap: number) {
  const L = cz.filter((c) => c.g < 0).length;
  const nPrzed = etap <= 2 ? 0 : etap === 3 ? G : G > 0 ? 1 : 0;
  const nPod = etap === 0 ? 1 : etap <= 2 ? cz.length : etap === 3 ? L : L > 0 ? 1 : 0;
  const przedW = nPrzed ? nPrzed * Bw + (nPrzed - 1) * gap + 6 : 0;
  const podW = nPod ? HOOK + nPod * Bw + (nPod - 1) * gap + 10 : 0;
  const x0 = (W - przedW - podW) / 2;
  const px = (j: number) => x0 + j * (Bw + gap);
  const hook = x0 + przedW;
  const qx = (j: number) => hook + HOOK + j * (Bw + gap);
  let li = 0;
  const seen = new Set<number>();
  const xs: number[] = [];
  const os: number[] = [];
  cz.forEach((c, i) => {
    if (etap === 0) {
      xs.push(qx(0));
      os.push(0);
    } else if (etap <= 2) {
      xs.push(qx(i));
      os.push(1);
    } else if (etap === 3) {
      if (c.g >= 0) {
        xs.push(px(c.g));
        os.push(seen.has(c.g) ? 0 : 1);
        seen.add(c.g);
      } else {
        xs.push(qx(li++));
        os.push(1);
      }
    } else {
      xs.push(c.g >= 0 ? px(0) : qx(0));
      os.push(0);
    }
  });
  return { xs, os, hook, roofEnd: hook + podW - 2, nPrzed, nPod, px, qx };
}

function Klocek({ x, y, w, h, text, color, op = 1 }: { x: number; y: number; w: number; h: number; text: string; color: string; op?: number }) {
  return (
    <g opacity={op} pointerEvents="none">
      <rect x={x} y={y} width={w} height={h} rx={9} fill="#14132b" />
      <rect x={x} y={y} width={w} height={h} rx={9} fill={color} fillOpacity={0.24} stroke={color} strokeWidth={2.2} />
      <text x={x + w / 2} y={y + h / 2} dy="0.36em" textAnchor="middle" fontSize={text.length > 2 ? 19 : 22} fontWeight={800} fill={P.text} fontFamily={FONT}>
        {text}
      </text>
    </g>
  );
}

function Klocki({ cz, G, N, st, etap, wlacz, W, narrow, anim, lines }: { cz: Cz[]; G: number; N: number; st: number; etap: number; wlacz: boolean; W: number; narrow: boolean; anim: boolean; lines: Linia[] }) {
  const Bw = 52;
  const B = 52;
  const gap = Math.min(18, Math.max(10, (W - 60 - HOOK - cz.length * Bw) / Math.max(1, cz.length - 1)));
  const yT = 150;
  const U = uklad(cz, G, etap, W, Bw, gap);
  const F = cz.length;
  const tw = useTween([...U.xs, ...U.os, U.hook, U.roofEnd], 7, anim);
  const hook = tw[2 * F] ?? U.hook;
  const roofEnd = tw[2 * F + 1] ?? U.roofEnd;
  const K = cz.reduce((acc, c, i) => (c.g >= 0 && cz.findIndex((d) => d.g === c.g) === i ? acc * c.v : acc), 1);
  const R = cz.reduce((acc, c) => (c.g < 0 ? acc * c.v : acc), 1);
  const grouped = etap >= 2;

  // kropki mnożenia między sąsiednimi klockami (w układzie docelowym)
  const dots: number[] = [];
  if (etap === 1 || etap === 2) for (let i = 0; i < F - 1; i++) dots.push(U.qx(i) + Bw + gap / 2);
  if (etap === 3) {
    for (let j = 0; j < U.nPrzed - 1; j++) dots.push(U.px(j) + Bw + gap / 2);
    for (let j = 0; j < U.nPod - 1; j++) dots.push(U.qx(j) + Bw + gap / 2);
  }
  const groups = Array.from({ length: G }, (_, gi) => {
    const idx = cz.map((c, i) => (c.g === gi ? i : -1)).filter((i) => i >= 0);
    return { i0: idx[0]!, i1: idx[idx.length - 1]!, v: cz[idx[0]!]!.v };
  });

  return (
    <>
      <Naglowek id="zapis" W={W} narrow={narrow} lines={lines} />

      {U.nPod > 0 && (
        <SvgPart id="znak" anchor={[hook + 4, yT - 30]}>
          <g pointerEvents="none" fontFamily={FONT}>
            <path d={`M${hook + 2},${yT + B * 0.55} l6,-4 l8,${B * 0.45 + 8} l10,${-(B + 18)} H${roofEnd} v8`} fill="none" stroke={P.text} strokeWidth={3} strokeLinejoin="round" strokeLinecap="round" />
            {st === 3 && (
              <text x={hook + 5} y={yT + B * 0.3} fontSize={15} fontWeight={800} fill={P.text} textAnchor="middle">
                3
              </text>
            )}
          </g>
        </SvgPart>
      )}

      <SvgPart id="czynnik" anchor={[U.qx(0) + Bw / 2, yT + B + 22]}>
        <g pointerEvents="none">
          {cz.map((c, i) => (
            <Klocek key={i} x={tw[i] ?? U.xs[i]!} y={yT} w={Bw} h={B} text={String(c.v)} color={grouped && c.g >= 0 ? P.accent : P.x} op={tw[F + i] ?? 1} />
          ))}
          {dots.map((x, i) => (
            <circle key={i} cx={x} cy={yT + B / 2} r={2.6} fill={P.text} />
          ))}
        </g>
        <rect x={U.qx(0)} y={yT} width={Math.max(Bw, U.nPod * (Bw + gap) - gap)} height={B} fill="transparent" />
      </SvgPart>

      {etap === 2 && G > 0 && (
        <SvgPart id="grupa" anchor={[U.qx(groups[0]!.i0) - 4, yT - 26]}>
          <g fontFamily={FONT}>
            {groups.map((g, gi) => {
              const x = U.qx(g.i0) - 4.5;
              const w = U.qx(g.i1) + Bw + 4.5 - x;
              return (
                <g key={gi}>
                  <rect x={x} y={yT - 5} width={w} height={B + 10} rx={12} fill="transparent" stroke={P.accent} strokeWidth={2.4} strokeDasharray="6 5" />
                  <text x={x + w / 2} y={yT + B + 28} textAnchor="middle" fontSize={narrow ? 16.5 : 14.5} fontWeight={700} fill={P.accent} pointerEvents="none">
                    {wlacz ? `${g.v}${sup(st)} = ${g.v ** st}` : st === 3 ? "trójka" : "para"}
                  </text>
                </g>
              );
            })}
          </g>
        </SvgPart>
      )}

      {etap === 0 && (
        <SvgPart id="reszta" anchor={[U.qx(0) + Bw + 16, yT + B + 8]}>
          <Klocek x={U.qx(0)} y={yT} w={Bw} h={B} text={String(N)} color={P.x} />
          <rect x={U.qx(0)} y={yT} width={Bw} height={B} fill="transparent" />
        </SvgPart>
      )}
      {etap >= 3 && U.nPrzed > 0 && (
        <SvgPart id="przed" anchor={[U.px(0) + 4, yT - 22]}>
          {etap === 4 && <Klocek x={U.px(0)} y={yT} w={Bw} h={B} text={String(K)} color={P.accent} />}
          <rect x={U.px(0)} y={yT} width={U.nPrzed * (Bw + gap) - gap} height={B} fill="transparent" />
          <text x={U.px(0) + (U.nPrzed * (Bw + gap) - gap) / 2} y={yT + B + 28} textAnchor="middle" fontSize={narrow ? 16.5 : 14.5} fontWeight={700} fill={P.accent} fontFamily={FONT} pointerEvents="none">
            przed
          </text>
        </SvgPart>
      )}
      {etap >= 3 && U.nPod > 0 && (
        <SvgPart id="reszta" anchor={[U.qx(0) + Bw + 16, yT + B + 8]}>
          {etap === 4 && <Klocek x={U.qx(0)} y={yT} w={Bw} h={B} text={String(R)} color={P.x} />}
          <rect x={U.qx(0)} y={yT} width={U.nPod * (Bw + gap) - gap} height={B} fill="transparent" />
          <text x={U.qx(0) + (U.nPod * (Bw + gap) - gap) / 2} y={yT + B + 28} textAnchor="middle" fontSize={narrow ? 16.5 : 14.5} fontWeight={700} fill={P.x} fontFamily={FONT} pointerEvents="none">
            pod znakiem
          </text>
        </SvgPart>
      )}
    </>
  );
}

export default function WylaczaniePrzedPierwiastek() {
  const scene = useScene();
  const wlacz = String(useSceneValue("kierunek", "wylacz")) === "wlacz";
  const stP = Number(useSceneValue("stopien", 2)) === 3 ? 3 : 2;
  const liczbaN = Math.min(999, Math.max(2, Math.round(Number(useSceneValue("liczba", 72)) || 72)));
  const etapRaw = Math.round(Number(useSceneValue("etap", 0)) || 0);
  const para = String(useSceneValue("para", "3,5"))
    .split(",")
    .map((x) => Math.round(Number(x)) || 0);
  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const W = viewWidth(size, H, 440, 820);
  const narrow = W < 600;

  let st = stP;
  let N = liczbaN;
  let cz: Cz[];
  let G: number;
  let etap: number;
  let lines: Linia[];
  const iloczyn = (xs: number[]) => xs.join(" · ");

  if (wlacz) {
    const a = Math.min(12, Math.max(2, para[0] || 3));
    const b = Math.min(99, Math.max(2, para[1] || 5));
    st = para[2] === 3 ? 3 : para[2] === 2 ? 2 : stP;
    N = a ** st * b;
    cz = [...Array.from({ length: st }, () => ({ v: a, g: 0 })), { v: b, g: -1 }];
    G = 1;
    const e = Math.min(2, Math.max(0, etapRaw));
    etap = e === 0 ? 4 : e === 1 ? 2 : 0;
    const aa = iloczyn(Array.from({ length: st }, () => a));
    lines =
      e === 0
        ? [{ t: `${a}${znakP(b, st)}` }, { t: `Jak wciągnąć ${a} pod znak pierwiastka?` }]
        : e === 1
          ? [{ t: `${a} wchodzi pod znak jako ${aa}` }, { t: `bo ${a} = ${znakP(aa, st)}`, c: P.accent }]
          : [{ t: `${a}${znakP(b, st)} = ${znakP(N, st)}`, c: P.accent }, { t: `bo ${aa} · ${b} = ${N}` }];
  } else {
    const r = rozklad(N, st);
    cz = r.cz;
    G = r.G;
    etap = Math.min(4, Math.max(0, etapRaw));
    const K = cz.reduce((acc, c, i) => (c.g >= 0 && cz.findIndex((d) => d.g === c.g) === i ? acc * c.v : acc), 1);
    const R = cz.reduce((acc, c) => (c.g < 0 ? acc * c.v : acc), 1);
    const grupy = st === 3 ? "trójek" : "par";
    // zapis z nawiasami wokół par/trójek, np. (2 · 2) · 2 · (3 · 3)
    const kawalki: string[] = [];
    cz.forEach((c, i) => {
      if (c.g < 0) kawalki.push(String(c.v));
      else if (cz.findIndex((d) => d.g === c.g) === i) kawalki.push(`(${iloczyn(Array.from({ length: st }, () => c.v))})`);
    });
    const nawiasy = kawalki.join(" · ");
    const kazda = st === 3 ? "Każda trójka" : "Każda para";
    lines =
      etap === 0
        ? [{ t: znakP(N, st) }, { t: `Czy pod znakiem kryje się ${st === 3 ? "sześcian" : "kwadrat"}?` }]
        : etap === 1
          ? [{ t: `${N} = ${iloczyn(cz.map((c) => c.v))}` }, { t: "rozkład na czynniki pierwsze" }]
          : etap === 2
            ? [{ t: `Szukamy ${grupy} jednakowych czynników` }, { t: G > 0 ? nawiasy : `nie ma ani jednej ${st === 3 ? "trójki" : "pary"}`, c: P.accent }]
            : G === 0
              ? [{ t: `Nie ma ${grupy} – nic nie wychodzi` }, { t: `${znakP(N, st)} zostaje bez zmian` }]
              : etap === 3
                ? [{ t: `${kazda} wychodzi jako JEDEN klocek` }, { t: "samotne czynniki zostają pod znakiem", c: P.x }]
                : [
                    { t: `${znakP(N, st)} = ${K}${R > 1 ? znakP(R, st) : ""}`, c: P.accent },
                    { t: `sprawdzenie: ${iloczyn([...Array.from({ length: st }, () => K), ...(R > 1 ? [R] : [])])} = ${N}` },
                  ];
  }

  return (
    <SvgStage ref={svgRef} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={wlacz ? "Włączanie czynnika pod znak pierwiastka" : "Wyłączanie czynnika przed znak pierwiastka"}>
      <Klocki key={`${wlacz}|${N}|${st}`} cz={cz} G={G} N={N} st={st} etap={etap} wlacz={wlacz} W={W} narrow={narrow} anim={scene.motion > 0} lines={lines} />
    </SvgStage>
  );
}
