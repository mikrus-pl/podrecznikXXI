/**
 * Wyłączanie jednomianu przed nawias jako sklejanie prostokątów (SVG) – lekcja „Wyrażenia algebraiczne
 * i wyłączanie jednomianu poza nawias” (LO 1).
 *
 * Model pola: każdy składnik sumy to prostokąt. Prostokąty mają wspólny bok – wspólny czynnik (po lewej, akcent).
 * Ich drugie boki (u góry) to składniki nawiasu. Gdy prostokąty się skleją, powstaje jeden prostokąt o bokach
 * „wspólny czynnik” i „suma w nawiasie”: ab + ac = a(b + c).
 * - przyklad „liczby”: prostokąty w skali, z kratką jednostkową (suwaki a, b, c; `litery` – podpisy a, b, c),
 * - przykłady z jednomianami: tabelka w tym samym układzie, ale nie w skali (ujemnego pola nie da się narysować);
 *   składnik ze znakiem minus ma różową ramkę.
 * Etapy (`etap` 0–4): 0 – sama suma (boki nieznane), 1 – NWD współczynników, 2 – cały wspólny jednomian
 * (najniższe potęgi liter), 3 – do nawiasu: każdy wyraz dzielimy przez wspólny jednomian, 4 – sklejenie
 * i sprawdzenie przez wymnożenie.
 *
 * Elementy (id → YAML `parts`): wspolny-czynnik, skladniki, nawias, zapis, sprawdzenie.
 * Stan: przyklad ("liczby" | "4x2+4x" | "6x3-9x2" | "10a2b-15ab2" | "8x4-4x3+12x2" | "-5x-10"),
 *   etap (0–4), a, b, c (przykład „liczby”, 1–6), litery (podpisy literami w przykładzie „liczby”).
 */
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { FONT, P, liczba, useElementSize, viewWidth } from "./plansza";
import { useTween } from "./wspolne-2d";

const H = 440;

interface Skladnik {
  /** wyraz sumy, np. "6x³" (ze znakiem: "−9x²") */
  wyraz: string;
  /** co trafia do nawiasu, np. "2x" / "−3" */
  wNawiasie: string;
  /** szerokość względna (tylko „liczby” – w skali) */
  szer?: number;
}

interface Przyklad {
  nwd: string;
  czynnik: string;
  opisNwd: string;
  opisLiter: string;
  skladniki: Skladnik[];
  wSkali?: { a: number };
}

const PRZYKLADY: Record<string, Przyklad> = {
  "4x2+4x": {
    nwd: "4",
    czynnik: "4x",
    opisNwd: "NWD(4, 4) = 4",
    opisLiter: "x² i x – najniższa potęga to x",
    skladniki: [
      { wyraz: "4x²", wNawiasie: "x" },
      { wyraz: "4x", wNawiasie: "1" },
    ],
  },
  "6x3-9x2": {
    nwd: "3",
    czynnik: "3x²",
    opisNwd: "NWD(6, 9) = 3",
    opisLiter: "x³ i x² – najniższa potęga to x²",
    skladniki: [
      { wyraz: "6x³", wNawiasie: "2x" },
      { wyraz: "−9x²", wNawiasie: "−3" },
    ],
  },
  "10a2b-15ab2": {
    nwd: "5",
    czynnik: "5ab",
    opisNwd: "NWD(10, 15) = 5",
    opisLiter: "z a² i a bierzemy a, z b i b² bierzemy b",
    skladniki: [
      { wyraz: "10a²b", wNawiasie: "2a" },
      { wyraz: "−15ab²", wNawiasie: "−3b" },
    ],
  },
  "8x4-4x3+12x2": {
    nwd: "4",
    czynnik: "4x²",
    opisNwd: "NWD(8, 4, 12) = 4",
    opisLiter: "x⁴, x³ i x² – najniższa potęga to x²",
    skladniki: [
      { wyraz: "8x⁴", wNawiasie: "2x²" },
      { wyraz: "−4x³", wNawiasie: "−x" },
      { wyraz: "12x²", wNawiasie: "3" },
    ],
  },
  "-5x-10": {
    nwd: "−5",
    czynnik: "−5",
    opisNwd: "NWD(5, 10) = 5 – i wyłączamy też minus: −5",
    opisLiter: "litera x nie stoi w każdym wyrazie – zostaje −5",
    skladniki: [
      { wyraz: "−5x", wNawiasie: "x" },
      { wyraz: "−10", wNawiasie: "2" },
    ],
  },
};

const minus = (t: string) => t.startsWith("−");
/** „2x”, „−3” → „2x − 3” (znak pierwszego wyrazu zostaje przy nim). */
const suma = (wyrazy: string[]) => wyrazy.map((w, i) => (i === 0 ? w : minus(w) ? ` − ${w.slice(1)}` : ` + ${w}`)).join("");
/** czynnik · wyraz z nawiasem przy liczbie ujemnej: „3x² · (−3)”. */
const razy = (a: string, b: string) => `${a} · ${minus(b) ? `(${b})` : b}`;

export default function WylaczaniePrzedNawias() {
  const scene = useScene();
  const klucz = String(useSceneValue("przyklad", "liczby"));
  const etap = Math.max(0, Math.min(4, Math.round(Number(useSceneValue("etap", 0)) || 0)));
  const a = Math.max(1, Math.min(6, Math.round(Number(useSceneValue("a", 4)) || 4)));
  const b = Math.max(1, Math.min(6, Math.round(Number(useSceneValue("b", 3)) || 3)));
  const c = Math.max(1, Math.min(6, Math.round(Number(useSceneValue("c", 5)) || 5)));
  const litery = !!useSceneValue("litery", false);
  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const W = viewWidth(size, H, 440, 900);
  const narrow = W < 640;

  /* przykład „liczby” budujemy z suwaków */
  const liczby = klucz === "liczby" || !PRZYKLADY[klucz];
  const A = litery ? "a" : String(a);
  const Bt = litery ? "b" : String(b);
  const Ct = litery ? "c" : String(c);
  const Pr: Przyklad = liczby
    ? {
        nwd: A,
        czynnik: A,
        opisNwd: litery ? "oba prostokąty mają wspólny bok a" : `oba prostokąty mają wspólny bok ${a}`,
        opisLiter: litery ? "oba prostokąty mają wspólny bok a" : `oba prostokąty mają wspólny bok ${a}`,
        skladniki: [
          { wyraz: litery ? "ab" : `${a} · ${b}`, wNawiasie: Bt, szer: b },
          { wyraz: litery ? "ac" : `${a} · ${c}`, wNawiasie: Ct, szer: c },
        ],
        wSkali: { a },
      }
    : PRZYKLADY[klucz]!;
  const n = Pr.skladniki.length;

  /* zapis u góry */
  const sumaTxt = suma(Pr.skladniki.map((s) => s.wyraz));
  const nawiasTxt = suma(Pr.skladniki.map((s) => s.wNawiasie));
  const iloczyn = liczby && !litery ? `${A} · (${nawiasTxt})` : `${Pr.czynnik}(${nawiasTxt})`;
  const wynikLiczby = liczby && !litery ? ` = ${a} · ${b + c} = ${a * (b + c)}` : "";
  const zapis = etap >= 3 ? `${sumaTxt} = ${iloczyn}${etap >= 4 ? wynikLiczby : ""}` : sumaTxt;
  const opis =
    etap === 0
      ? liczby
        ? "dwa prostokąty – pole każdego to iloczyn boków"
        : "każdy wyraz to „pole” prostokąta – jakie ma boki?"
      : etap === 1
        ? Pr.opisNwd
        : etap === 2
          ? liczby
            ? Pr.opisNwd
            : `${Pr.opisLiter} → wspólny jednomian ${Pr.czynnik}`
          : etap === 3
            ? liczby
              ? `drugie boki: ${Bt} i ${Ct} – razem ${litery ? "b + c" : b + c}`
              : `każdy wyraz dzielimy przez ${Pr.czynnik}`
            : "sklejamy w jeden prostokąt i sprawdzamy";

  /* układ */
  const gapCel = etap >= 4 ? 0 : narrow ? 14 : 22;
  const tw = useTween([gapCel], 5, scene.motion > 0);
  const gap = tw[0] ?? gapCel;
  const hw = narrow ? 84 : 120; // kolumna wspólnego czynnika
  const hh = narrow ? 50 : 54; // wiersz boków u góry
  const x0 = (narrow ? 10 : 24) + hw;
  const xMax = W - (narrow ? 12 : 28);
  const y0 = 104 + hh;
  const yMax = H - 92;
  const wDost = xMax - x0 - gap * (n - 1);
  let szer: number[];
  let wys: number;
  let jednostka = 0;
  if (Pr.wSkali) {
    const sum = Pr.skladniki.reduce((s, k) => s + (k.szer ?? 1), 0);
    jednostka = Math.min(wDost / sum, (yMax - y0) / Pr.wSkali.a, narrow ? 40 : 48);
    szer = Pr.skladniki.map((k) => (k.szer ?? 1) * jednostka);
    wys = Pr.wSkali.a * jednostka;
  } else {
    szer = Pr.skladniki.map(() => Math.min(wDost / n, narrow ? 150 : 210));
    wys = Math.min(yMax - y0, narrow ? 150 : 170);
  }
  const lacznie = szer.reduce((s, v) => s + v, 0) + gap * (n - 1);
  // całość wyśrodkowana w poziomie
  const sx = Math.max(x0, x0 + (xMax - x0 - lacznie) / 2);
  const xs: number[] = [];
  szer.reduce((x, w) => (xs.push(x), x + w + gap), sx);
  const yTop = y0;
  const yBot = y0 + wys;

  const pokazNwd = liczby || etap >= 1;
  const pokazCzynnik = liczby || etap >= 2;
  const pokazNawias = liczby || etap >= 3;
  const czynnikTxt = pokazCzynnik || (pokazNwd && Pr.nwd === Pr.czynnik) ? Pr.czynnik : pokazNwd ? `${Pr.nwd}…` : "?";
  const wyrozBok = etap >= 1;

  const fsZapis = Math.min(narrow ? 24 : 30, (W - 24) / (zapis.length * 0.56));
  const fsCel = (t: string, w: number) => Math.min(narrow ? 20 : 24, (w - 12) / (t.length * 0.58));

  /* sprawdzenie przez wymnożenie */
  const spr = Pr.skladniki.map((s) =>
    liczby && !litery
      ? `${razy(A, s.wNawiasie)} = ${a * Number(s.wNawiasie)}`
      : liczby
        ? `a · ${s.wNawiasie} = ${s.wyraz}`
        : `${razy(Pr.czynnik, s.wNawiasie)} = ${s.wyraz}`,
  );
  const sprTxt = spr.join(",   ");
  const sprJedenWiersz = sprTxt.length * 0.56 * (narrow ? 18 : 17) < W - 24;

  return (
    <SvgStage ref={svgRef} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={zapis}>
      {/* zapis */}
      <SvgPart id="zapis" anchor={[W - 22, 24]}>
        <g fontFamily={FONT} pointerEvents="none" textAnchor="middle">
          <text x={W / 2} y={38} fontSize={fsZapis} fontWeight={700} fill={P.text}>
            {zapis}
          </text>
          <text x={W / 2} y={70} fontSize={Math.min(narrow ? 18 : 17, (W - 20) / (opis.length * 0.53))} fill={P.muted}>
            {opis}
          </text>
        </g>
      </SvgPart>

      {/* wspólny czynnik – bok wspólny dla wszystkich prostokątów */}
      <SvgPart id="wspolny-czynnik" anchor={[sx - hw / 2, yTop - 18]}>
        <g pointerEvents="none" fontFamily={FONT}>
          <line x1={sx - 14} x2={sx - 14} y1={yTop} y2={yBot} stroke={wyrozBok ? P.accent : P.faint} strokeWidth={wyrozBok ? 3 : 2} />
          <line x1={sx - 20} x2={sx - 8} y1={yTop} y2={yTop} stroke={wyrozBok ? P.accent : P.faint} strokeWidth={2} />
          <line x1={sx - 20} x2={sx - 8} y1={yBot} y2={yBot} stroke={wyrozBok ? P.accent : P.faint} strokeWidth={2} />
          <text
            x={sx - 22}
            y={(yTop + yBot) / 2}
            dy="0.36em"
            textAnchor="end"
            fontSize={Math.min(narrow ? 22 : 26, (hw - 20) / (czynnikTxt.length * 0.58))}
            fontWeight={700}
            fill={pokazNwd ? P.accent : P.dim}
          >
            {czynnikTxt}
          </text>
          {/* przy rozsuniętych prostokątach: ten sam bok przy każdym z nich */}
          {wyrozBok &&
            xs
              .slice(1)
              .map((x, i) =>
                gap > 2 ? <line key={i} x1={x} x2={x} y1={yTop} y2={yBot} stroke={P.accent} strokeWidth={3} strokeOpacity={Math.min(1, gap / 10)} /> : null,
              )}
          {wyrozBok && <line x1={xs[0]} x2={xs[0]} y1={yTop} y2={yBot} stroke={P.accent} strokeWidth={3} />}
        </g>
      </SvgPart>

      {/* składniki sumy = prostokąty */}
      <SvgPart id="skladniki" anchor={[xs[n - 1]! + szer[n - 1]! - 16, yBot + 22]}>
        {Pr.skladniki.map((s, i) => {
          const x = xs[i]!;
          const w = szer[i]!;
          const neg = minus(s.wyraz);
          const pole = liczby && !litery ? `${s.wyraz} = ${a * (s.szer ?? 1)}` : s.wyraz;
          const tekst = liczby && !litery && pole.length * 0.58 * 18 > w - 10 ? String(a * (s.szer ?? 1)) : pole;
          return (
            <g key={i} pointerEvents="none" fontFamily={FONT}>
              <rect
                x={x}
                y={yTop}
                width={w}
                height={wys}
                fill={neg ? P.warn : P.x}
                fillOpacity={0.13}
                stroke={neg ? P.warn : P.x}
                strokeOpacity={0.85}
                strokeWidth={2}
                strokeDasharray={neg ? "7 5" : undefined}
              />
              {Pr.wSkali &&
                jednostka >= 12 &&
                Array.from({ length: (s.szer ?? 1) - 1 }, (_, k) => (
                  <line key={`v${k}`} x1={x + (k + 1) * jednostka} x2={x + (k + 1) * jednostka} y1={yTop} y2={yBot} stroke={P.x} strokeOpacity={0.25} />
                ))}
              {Pr.wSkali &&
                jednostka >= 12 &&
                Array.from({ length: Pr.wSkali.a - 1 }, (_, k) => (
                  <line key={`h${k}`} x1={x} x2={x + w} y1={yTop + (k + 1) * jednostka} y2={yTop + (k + 1) * jednostka} stroke={P.x} strokeOpacity={0.25} />
                ))}
              <rect
                x={x + w / 2 - Math.min(w - 8, tekst.length * fsCel(tekst, w) * 0.6 + 16) / 2}
                y={(yTop + yBot) / 2 - fsCel(tekst, w) * 0.85}
                width={Math.min(w - 8, tekst.length * fsCel(tekst, w) * 0.6 + 16)}
                height={fsCel(tekst, w) * 1.7}
                rx={6}
                fill={P.panel}
                opacity={Pr.wSkali ? 0.85 : 0}
              />
              <text
                x={x + w / 2}
                y={(yTop + yBot) / 2}
                dy="0.36em"
                textAnchor="middle"
                fontSize={fsCel(tekst, w)}
                fontWeight={700}
                fill={neg ? P.warn : P.text}
              >
                {tekst}
              </text>
            </g>
          );
        })}
      </SvgPart>

      {/* drugie boki = to, co trafia do nawiasu */}
      <SvgPart id="nawias" anchor={[sx + lacznie / 2, yTop - hh + 4]}>
        <g pointerEvents="none" fontFamily={FONT}>
          {Pr.skladniki.map((s, i) => {
            const x = xs[i]!;
            const w = szer[i]!;
            const t = pokazNawias ? s.wNawiasie : "?";
            return (
              <g key={i}>
                <line x1={x} x2={x + w} y1={yTop - 12} y2={yTop - 12} stroke={pokazNawias ? P.y : P.faint} strokeWidth={2} />
                <line x1={x} x2={x} y1={yTop - 18} y2={yTop - 6} stroke={pokazNawias ? P.y : P.faint} strokeWidth={2} />
                <line x1={x + w} x2={x + w} y1={yTop - 18} y2={yTop - 6} stroke={pokazNawias ? P.y : P.faint} strokeWidth={2} />
                <text
                  x={x + w / 2}
                  y={yTop - 22}
                  textAnchor="middle"
                  fontSize={Math.min(narrow ? 19 : 22, (w - 6) / (t.length * 0.58))}
                  fontWeight={700}
                  fill={pokazNawias ? (minus(t) ? P.warn : P.y) : P.dim}
                >
                  {t}
                </text>
              </g>
            );
          })}
          {etap >= 4 && (
            <>
              <path d={`M${sx},${yTop - hh + 4} v-6 h${lacznie} v6`} fill="none" stroke={P.y} strokeWidth={2} />
              <text x={sx + lacznie / 2} y={yTop - hh - 8} textAnchor="middle" fontSize={narrow ? 17 : 19} fontWeight={700} fill={P.y}>
                ({nawiasTxt})
              </text>
            </>
          )}
        </g>
      </SvgPart>

      {/* obrys sklejonego prostokąta + sprawdzenie */}
      {etap >= 4 && <rect x={sx} y={yTop} width={lacznie} height={wys} fill="none" stroke={P.accent} strokeWidth={3} pointerEvents="none" />}
      {etap >= 4 && (
        <SvgPart id="sprawdzenie" anchor={[W - 22, yBot + 40]}>
          <g fontFamily={FONT} pointerEvents="none" textAnchor="middle" fontSize={narrow ? 18 : 17} fill={P.accent}>
            {sprJedenWiersz ? (
              <text x={W / 2} y={yBot + 44}>
                {`sprawdzenie: ${sprTxt}`}
              </text>
            ) : (
              spr.map((t, i) => (
                <text key={i} x={W / 2} y={yBot + 34 + i * 24}>
                  {t}
                </text>
              ))
            )}
          </g>
        </SvgPart>
      )}
      {liczby && !litery && etap < 4 && (
        <text x={W / 2} y={yBot + 44} textAnchor="middle" fontSize={narrow ? 18 : 17} fill={P.muted} fontFamily={FONT} pointerEvents="none">
          {`razem: ${a * b} + ${a * c} = ${liczba(a * b + a * c)} kratek`}
        </text>
      )}
    </SvgStage>
  );
}
