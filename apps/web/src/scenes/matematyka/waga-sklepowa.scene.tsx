/**
 * Waga sklepowa (SVG, kl. IV) – lekcja „Masa w praktyce: zakupy i przepisy”.
 *
 * Trzy tryby (`tryb`):
 * - "porcja": na wadze leży towar z ceną za 1 kg (ser żółty 36 zł, twaróg 20 zł, orzechy 45 zł). Suwak masy skacze
 *   co 5 dag. Wyświetlacz pokazuje masę w dag i jako część kilograma (25 dag = 1/4 kg), cenę za 1 kg i kwotę
 *   do zapłaty. Pod wagą dwa paski podzielone na tyle samo równych części: 1 kg = 100 dag i cena za 1 kg.
 *   Ile części masy kupujemy, tyle części ceny płacimy (36 zł : 4 = 9 zł; 45 zł : 10 = 4,50 zł, 3 · 4,50 zł = 13,50 zł).
 * - "paczki": dwie paczki kakao z lekcji (100 g za 6 zł, 200 g za 10 zł) sprowadzone do wspólnej masy –
 *   na półce, 100 g, 200 g albo 1 kg. Na wspólnym pasku układamy tyle paczek, ile się zmieści, i sumujemy ceny.
 * - "spizarnia": przepis na szarlotkę (mąka 40 dag, masło 250 g, cukier 15 dag, jabłka 1 kg 20 dag) i spiżarnia
 *   (1 kg, 200 g, 500 g, 0 g). Paski „potrzeba” i „mamy” w jednej skali, liczby w wybranej jednostce;
 *   „jak w przepisie” – zapisy w różnych jednostkach (wtedy porównać się nie da). Jedna albo dwie blachy.
 *
 * Elementy (id → YAML `parts`):
 *   porcja: "towar", "wyswietlacz", "pasek-masy", "pasek-ceny", "rachunek";
 *   paczki: "paczka-mala", "paczka-rodzinna", "wspolna-masa", "werdykt";
 *   spizarnia: "potrzeba", "mamy", "roznica", "jednostka".
 * Stan: tryb ("porcja" | "paczki" | "spizarnia"),
 *   porcja: towar ("ser" | "twarog" | "orzechy"), masa (dag, 5–100, co 5), podzial (liczba części paska; 0 = sama dobiera),
 *   paczki: wspolna ("polka" | "100" | "200" | "1000" – gramy),
 *   spizarnia: jednostka ("przepis" | "g" | "dag" | "kg"), blachy (1 | 2).
 */
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { FONT, P, useElementSize, viewWidth } from "./plansza";
import { useTween } from "./wspolne-2d";

const H = 440;
const fit = (s: string, maxW: number, fs: number, min = 12) => Math.max(min, Math.min(fs, maxW / Math.max(1, s.length * 0.56)));
const gcd = (a: number, b: number): number => (b ? gcd(b, a % b) : a);

/** Kwota po polsku: „9 zł”, „4,50 zł”. */
const zl = (v: number) => {
  const r = Math.round(v * 100) / 100;
  return Number.isInteger(r) ? `${r} zł` : `${r.toFixed(2).replace(".", ",")} zł`;
};
/** Kwota jak na wyświetlaczu wagi: zawsze z groszami. */
const zlLcd = (v: number) => `${(Math.round(v * 100) / 100).toFixed(2).replace(".", ",")} zł`;

const TOWARY: Record<string, { nazwa: string; cena: number; kolor: string }> = {
  ser: { nazwa: "Ser żółty", cena: 36, kolor: "#e6c16a" },
  twarog: { nazwa: "Twaróg", cena: 20, kolor: "#e8e6f1" },
  orzechy: { nazwa: "Orzechy", cena: 45, kolor: "#b9895c" },
};

/** Ułamek piętrowy w SVG (środek kreski w punkcie x, y). */
function Ulamek({ x, y, l, m, fs, fill }: { x: number; y: number; l: number; m: number; fs: number; fill: string }) {
  const w = fs * 0.62 * Math.max(String(l).length, String(m).length) + 4;
  return (
    <g fontFamily={FONT} fontWeight={700} fill={fill} textAnchor="middle">
      <text x={x} y={y - fs * 0.18} fontSize={fs}>
        {l}
      </text>
      <line x1={x - w / 2} x2={x + w / 2} y1={y} y2={y} stroke={fill} strokeWidth={1.6} />
      <text x={x} y={y + fs * 0.9} fontSize={fs}>
        {m}
      </text>
    </g>
  );
}

export default function WagaSklepowa() {
  const tryb = String(useSceneValue("tryb", "porcja"));
  if (tryb === "paczki") return <Paczki />;
  if (tryb === "spizarnia") return <Spizarnia />;
  return <Porcja />;
}

/* ───────────────────────── tryb „porcja” ───────────────────────── */

function Towar({ id, cx, panY, masa, maxW }: { id: string; cx: number; panY: number; masa: number; maxW: number }) {
  const t = TOWARY[id] ?? TOWARY.ser!;
  const f = Math.sqrt(Math.max(0.02, masa) / 100);
  if (id === "orzechy") {
    // kupka orzechów: jeden orzech = 5 dag
    const n = Math.max(1, Math.round(masa / 5));
    const r = Math.min(11, maxW / 14);
    const out: React.ReactNode[] = [];
    let left = n;
    let row = 0;
    const perRow = [6, 5, 4, 3, 2, 1];
    while (left > 0 && row < perRow.length) {
      const k = Math.min(left, perRow[row]!);
      for (let j = 0; j < k; j++) {
        const x = cx + (j - (k - 1) / 2) * r * 2.05;
        const y = panY - r * 0.85 - row * r * 1.55;
        out.push(<ellipse key={`${row}-${j}`} cx={x} cy={y} rx={r} ry={r * 0.82} fill={t.kolor} stroke="rgba(0,0,0,0.35)" strokeWidth={1} />);
      }
      left -= k;
      row++;
    }
    return <g>{out}</g>;
  }
  const w = maxW * (0.35 + 0.6 * f);
  const h = 74 * (0.3 + 0.7 * f);
  if (id === "twarog") {
    return (
      <g>
        <rect x={cx - w / 2} y={panY - h * 0.7} width={w} height={h * 0.7} rx={8} fill={t.kolor} fillOpacity={0.9} />
        <rect x={cx - w / 2} y={panY - h * 0.7} width={w} height={8} rx={4} fill="#ffffff" fillOpacity={0.6} />
      </g>
    );
  }
  // ser: klin z dziurkami
  const x1 = cx - w / 2;
  const x2 = cx + w / 2;
  return (
    <g>
      <path d={`M${x1} ${panY} L${x2} ${panY} L${x2} ${panY - h * 0.45} L${x1} ${panY - h} Z`} fill={t.kolor} fillOpacity={0.92} />
      <circle cx={x1 + w * 0.28} cy={panY - h * 0.35} r={Math.max(2, h * 0.09)} fill="rgba(0,0,0,0.22)" />
      <circle cx={x1 + w * 0.62} cy={panY - h * 0.22} r={Math.max(2, h * 0.07)} fill="rgba(0,0,0,0.22)" />
      <circle cx={x1 + w * 0.48} cy={panY - h * 0.55} r={Math.max(1.5, h * 0.05)} fill="rgba(0,0,0,0.22)" />
    </g>
  );
}

function Porcja() {
  const scene = useScene();
  const towarId = String(useSceneValue("towar", "ser"));
  const t = TOWARY[towarId] ?? TOWARY.ser!;
  const masa = Math.min(100, Math.max(5, Math.round((Number(useSceneValue("masa", 25)) || 25) / 5) * 5));
  const podzial = Math.round(Number(useSceneValue("podzial", 0)) || 0);
  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const W = viewWidth(size, H, 360, 900);
  const [mT] = useTween([masa], 7, scene.motion > 0);

  const g = gcd(masa, 100);
  const num = masa / g;
  const denAuto = 100 / g;
  const den = podzial > 0 && podzial <= 20 && (masa * podzial) % 100 === 0 ? podzial : denAuto;
  const k = (masa * den) / 100; // ile części kupujemy
  const czesc = t.cena / den; // cena jednej części
  const doZaplaty = (t.cena * masa) / 100;

  /* ── waga ── */
  const sw = Math.min(280, Math.max(150, W * 0.42));
  const sx = 12;
  const cx = sx + sw / 2;
  const panY = 128;
  const dx = sx + sw + 14;
  const dw = W - 12 - dx;

  /* ── paski ── */
  const bx = 16;
  const bw = W - 32;
  const pw = bw / den;
  const fill = (mT! / 100) * bw;
  const masaTxt = `${masa} dag`;
  const reszta = masa === 100 ? 70 : 16 * 0.62 * String(denAuto).length + 4 + 20 * 1.9 + 16; // „= 1/4 kg”
  const masaFs = Math.max(17, Math.min(26, (dw - 28 - reszta) / (masaTxt.length * 0.58)));
  const masaW = masaTxt.length * masaFs * 0.58;
  const eqFs = Math.min(20, masaFs);
  const eqX = dx + 14 + masaW + 6;
  const fracW = 16 * 0.62 * String(denAuto).length + 4;
  const fracX = eqX + eqFs * 0.7 + 4 + fracW / 2;
  const partMasa = `${100 / den} dag`;
  const partCena = zl(czesc);
  const linia1 = den === 1 ? `cały kilogram: ${zl(t.cena)}` : `1 część: ${zl(t.cena)} : ${den} = ${zl(czesc)}`;
  const linia2 = k > 1 && den > 1 ? `${k} części: ${k} · ${zl(czesc)} = ${zl(doZaplaty)}` : "";

  const pasek = (y: number, kolor: string, label: string, partLabel: string) => (
    <g>
      <rect x={bx} y={y} width={bw} height={34} rx={6} fill="rgba(242,241,248,0.05)" stroke={P.faint} strokeWidth={1.5} />
      <rect x={bx} y={y} width={Math.max(0, fill)} height={34} rx={6} fill={kolor} fillOpacity={0.62} />
      {Array.from({ length: den - 1 }, (_, i) => (
        <line key={i} x1={bx + pw * (i + 1)} x2={bx + pw * (i + 1)} y1={y} y2={y + 34} stroke={P.line} strokeWidth={1.4} />
      ))}
      {den > 1 &&
        pw > partLabel.length * 6.8 + 4 &&
        Array.from({ length: den }, (_, i) => (
          <text key={`t${i}`} x={bx + pw * (i + 0.5)} y={y + 22} textAnchor="middle" fontSize={pw > partLabel.length * 7.4 + 8 ? 13 : 12} fontWeight={600} fill={i < k ? "#11101f" : P.muted} fontFamily={FONT}>
            {partLabel}
          </text>
        ))}
      <text x={bx} y={y - 8} fontSize={14} fill={P.muted} fontFamily={FONT}>
        {label}
      </text>
      {den > 1 && (
        <text x={bx + bw} y={y - 8} textAnchor="end" fontSize={14} fill={P.muted} fontFamily={FONT}>
          {den} części po {partLabel}
        </text>
      )}
    </g>
  );

  return (
    <SvgStage ref={svgRef} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`${t.nazwa}: ${masa} dag, do zapłaty ${zl(doZaplaty)}`}>
      {/* waga z towarem */}
      <SvgPart id="towar" anchor={[cx, panY - 96]}>
        <Towar id={towarId} cx={cx} panY={panY - 6} masa={mT!} maxW={sw * 0.72} />
        <rect x={sx + sw * 0.05} y={panY - 6} width={sw * 0.9} height={10} rx={5} fill="rgba(242,241,248,0.32)" />
        <rect x={cx - 10} y={panY + 4} width={20} height={22} fill="rgba(242,241,248,0.16)" />
        <rect x={sx} y={panY + 26} width={sw} height={74} rx={14} fill="rgba(242,241,248,0.07)" stroke={P.faint} strokeWidth={1.5} />
        <text x={cx} y={panY + 58} textAnchor="middle" fontSize={fit(t.nazwa, sw - 20, 17)} fontWeight={700} fill={P.text} fontFamily={FONT}>
          {t.nazwa}
        </text>
        <text x={cx} y={panY + 82} textAnchor="middle" fontSize={fit(`${t.cena} zł za 1 kg`, sw - 20, 15)} fill={P.muted} fontFamily={FONT}>
          {t.cena} zł za 1 kg
        </text>
      </SvgPart>

      {/* wyświetlacz */}
      <SvgPart id="wyswietlacz" anchor={[dx + dw - 18, 30]}>
        <rect x={dx} y={14} width={dw} height={214} rx={12} fill={P.panel} stroke={P.faint} strokeWidth={1.5} />
        <text x={dx + 14} y={38} fontSize={13} fill={P.muted} fontFamily={FONT}>
          masa
        </text>
        <text x={dx + 14} y={70} fontSize={masaFs} fontWeight={700} fill={P.x} fontFamily={FONT}>
          {masaTxt}
        </text>
        {masa === 100 ? (
          <text x={dx + 14 + masaW + 8} y={70} fontSize={Math.min(22, masaFs)} fontWeight={700} fill={P.x} fontFamily={FONT}>
            = 1 kg
          </text>
        ) : (
          <g>
            <text x={eqX} y={70} fontSize={eqFs} fontWeight={700} fill={P.x} fontFamily={FONT}>
              =
            </text>
            <Ulamek x={fracX} y={63} l={num} m={denAuto} fs={16} fill={P.x} />
            <text x={fracX + fracW / 2 + 6} y={70} fontSize={eqFs} fontWeight={700} fill={P.x} fontFamily={FONT}>
              kg
            </text>
          </g>
        )}
        <text x={dx + 14} y={110} fontSize={13} fill={P.muted} fontFamily={FONT}>
          cena za 1 kg
        </text>
        <text x={dx + 14} y={136} fontSize={fit(zlLcd(t.cena), dw - 28, 20)} fontWeight={600} fill={P.text} fontFamily={FONT}>
          {zlLcd(t.cena)}
        </text>
        <text x={dx + 14} y={170} fontSize={13} fill={P.muted} fontFamily={FONT}>
          do zapłaty
        </text>
        <text x={dx + 14} y={206} fontSize={fit(zlLcd(doZaplaty), dw - 28, 30)} fontWeight={800} fill={P.accent} fontFamily={FONT}>
          {zlLcd(doZaplaty)}
        </text>
      </SvgPart>

      <SvgPart id="pasek-masy" anchor={[bx + 4, 252]}>
        {pasek(266, P.x, "1 kg = 100 dag", partMasa)}
      </SvgPart>
      <SvgPart id="pasek-ceny" anchor={[bx + 4, 316]}>
        {pasek(330, P.accent, `${t.cena} zł za 1 kg`, partCena)}
      </SvgPart>

      <SvgPart id="rachunek" anchor={[W - 26, 392]}>
        <text x={W / 2} y={linia2 ? 396 : 406} textAnchor="middle" fontSize={fit(linia1, W - 30, 18, 13)} fontWeight={700} fill={linia2 ? P.text : P.accent} fontFamily={FONT}>
          {linia1}
        </text>
        {linia2 && (
          <text x={W / 2} y={424} textAnchor="middle" fontSize={fit(linia2, W - 30, 18, 13)} fontWeight={700} fill={P.accent} fontFamily={FONT}>
            {linia2}
          </text>
        )}
      </SvgPart>
    </SvgStage>
  );
}

/* ───────────────────────── tryb „paczki” ───────────────────────── */

const PACZKI = [
  { id: "paczka-mala", nazwa: "Paczka mała", masa: 100, cena: 6, kolor: P.x },
  { id: "paczka-rodzinna", nazwa: "Paczka rodzinna", masa: 200, cena: 10, kolor: P.y },
] as const;

const gramy = (g: number) => (g >= 1000 ? `${g / 1000} kg` : `${g} g`);

function Paczki() {
  const scene = useScene();
  const wsp = String(useSceneValue("wspolna", "polka"));
  const polka = !["100", "200", "1000"].includes(wsp);
  const M = polka ? 200 : Number(wsp);
  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const W = viewWidth(size, H, 360, 900);
  const [mT] = useTween([M], 6, scene.motion > 0);

  const x0 = 16;
  const tw = W - 32;
  const sumy = PACZKI.map((p) => (polka ? p.cena : (p.cena * M) / p.masa));
  const tanszy = polka ? -1 : sumy[0]! < sumy[1]! ? 0 : sumy[1]! < sumy[0]! ? 1 : -1;
  const roznica = Math.abs(sumy[0]! - sumy[1]!);

  const naglowek = polka ? "Na półce: po jednej paczce" : `Porównujemy cenę za ${gramy(M)}${M === 1000 ? " (1000 g)" : ""}`;
  const werdykt = polka
    ? "6 zł < 10 zł – ale w paczkach jest różna masa!"
    : tanszy < 0
      ? `Za ${gramy(M)} obie paczki kosztują tyle samo.`
      : `Za ${gramy(M)} ${tanszy === 1 ? "rodzinna" : "mała"} jest tańsza o ${zl(roznica)}`;

  // podziałka wspólnej masy
  const krokG = M >= 1000 ? 100 : 50;
  const ticks = Array.from({ length: Math.floor(M / krokG) + 1 }, (_, i) => i * krokG);

  return (
    <SvgStage ref={svgRef} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`${naglowek}. ${werdykt}`}>
      <SvgPart id="wspolna-masa" anchor={[W - 26, 24]}>
        <text x={x0} y={30} fontSize={fit(naglowek, W - 70, 19, 14)} fontWeight={700} fill={P.text} fontFamily={FONT}>
          {naglowek}
        </text>
        <line x1={x0} x2={x0 + tw} y1={64} y2={64} stroke={P.line} strokeWidth={1.5} />
        {ticks.map((g) => {
          const x = x0 + (g / mT!) * tw;
          if (x > x0 + tw + 0.5) return null;
          const big = g === 0 || g === M || (M >= 1000 ? g % 500 === 0 : g % 100 === 0);
          return (
            <g key={g}>
              <line x1={x} x2={x} y1={big ? 56 : 60} y2={68} stroke={P.line} strokeWidth={1.2} />
              {big && (
                <text x={x} y={86} textAnchor={g === 0 ? "start" : g === M ? "end" : "middle"} fontSize={13} fill={P.muted} fontFamily={FONT}>
                  {g === M && M === 1000 ? "1 kg" : `${g} g`}
                </text>
              )}
            </g>
          );
        })}
      </SvgPart>

      {PACZKI.map((p, i) => {
        const y = 108 + i * 128;
        const n = polka ? 1 : M / p.masa;
        const tile = (p.masa / mT!) * tw;
        const ile = Math.ceil(n - 1e-9);
        const opis = `${p.nazwa}: ${p.masa} g za ${p.cena} zł`;
        const suma = polka
          ? `${zl(p.cena)}`
          : n < 1
            ? `pół paczki: ${p.cena} zł : 2 = ${zl(sumy[i]!)}`
            : n === 1
              ? `1 paczka = ${zl(sumy[i]!)}`
              : `${n} · ${p.cena} zł = ${zl(sumy[i]!)}`;
        const win = i === tanszy;
        return (
          <SvgPart key={p.id} id={p.id} anchor={[x0 + tw - 14, y + 2]}>
            <text x={x0} y={y + 4} fontSize={fit(opis, W - 70, 17, 13)} fontWeight={600} fill={P.text} fontFamily={FONT}>
              {opis}
            </text>
            <rect x={x0} y={y + 16} width={tw} height={50} rx={6} fill="rgba(242,241,248,0.04)" stroke={P.faint} strokeWidth={1.2} strokeDasharray="5 4" />
            {Array.from({ length: ile }, (_, j) => {
              const frac = Math.min(1, n - j);
              const x = x0 + j * tile;
              const w = Math.min(tile * frac, x0 + tw - x);
              if (w <= 0.5) return null;
              const cena = p.cena * frac;
              const lab = zl(cena);
              return (
                <g key={j}>
                  <rect x={x + 1} y={y + 18} width={Math.max(0, w - 2)} height={46} rx={5} fill={p.kolor} fillOpacity={frac < 1 ? 0.3 : 0.55} stroke={p.kolor} strokeWidth={1.4} strokeDasharray={frac < 1 ? "4 3" : undefined} />
                  {w > lab.length * 6.7 + 3 && (
                    <text x={x + w / 2} y={y + 46} textAnchor="middle" fontSize={w > lab.length * 7.2 + 6 ? 13 : 12} fontWeight={700} fill={P.text} fontFamily={FONT}>
                      {lab}
                    </text>
                  )}
                </g>
              );
            })}
            <text x={x0 + tw} y={y + 92} textAnchor="end" fontSize={fit(suma, tw, 18, 13)} fontWeight={700} fill={win ? P.accent : P.text} fontFamily={FONT}>
              {suma}
            </text>
          </SvgPart>
        );
      })}

      <SvgPart id="werdykt" anchor={[x0 + 10, H - 62]}>
        <text x={W / 2} y={H - 30} textAnchor="middle" fontSize={fit(werdykt, W - 24, 19, 13)} fontWeight={700} fill={polka ? P.warn : P.accent} fontFamily={FONT}>
          {werdykt}
        </text>
        {!polka && M === 100 && (
          <text x={W / 2} y={H - 8} textAnchor="middle" fontSize={fit("płacimy 5 zł za każde 100 g zamiast 6 zł", W - 24, 15, 12)} fill={P.muted} fontFamily={FONT}>
            płacimy 5 zł za każde 100 g zamiast 6 zł
          </text>
        )}
      </SvgPart>
    </SvgStage>
  );
}

/* ───────────────────────── tryb „spizarnia” ───────────────────────── */

type Jedn = "g" | "dag" | "kg";
const SKLADNIKI: { nazwa: string; potrzeba: number; jp: Jedn; mamy: number; jm: Jedn; mamyOpis?: string }[] = [
  { nazwa: "Mąka pszenna", potrzeba: 400, jp: "dag", mamy: 1000, jm: "kg" },
  { nazwa: "Masło", potrzeba: 250, jp: "g", mamy: 200, jm: "g", mamyOpis: "1 kostka" },
  { nazwa: "Cukier", potrzeba: 150, jp: "dag", mamy: 500, jm: "g" },
  { nazwa: "Jabłka", potrzeba: 1200, jp: "kg", mamy: 0, jm: "g" },
];

/** Masa w gramach zapisana w jednostce: „250 g”, „25 dag”, „1 kg 20 dag”. */
function zapis(g: number, j: Jedn): string {
  if (j === "g") return `${g} g`;
  if (j === "dag") return `${g / 10} dag`;
  const kg = Math.floor(g / 1000);
  const dag = (g % 1000) / 10;
  if (!kg) return `${dag} dag`;
  return dag ? `${kg} kg ${dag} dag` : `${kg} kg`;
}

function Spizarnia() {
  const scene = useScene();
  const jRaw = String(useSceneValue("jednostka", "przepis"));
  const jedn: Jedn | "przepis" = jRaw === "g" || jRaw === "dag" || jRaw === "kg" ? jRaw : "przepis";
  const blachy = Number(useSceneValue("blachy", 1)) === 2 ? 2 : 1;
  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const W = viewWidth(size, H, 360, 900);
  const tw = useTween(SKLADNIKI.map((s) => s.potrzeba * blachy), 6, scene.motion > 0);

  const x0 = 16;
  const bw = W - 32;
  const top = 76;
  const rowH = (H - top - 6) / SKLADNIKI.length;
  const naglowek = `Szarlotka: ${blachy === 1 ? "1 blacha" : "2 blachy"}`;
  const jOpis = jedn === "przepis" ? "liczby jak w przepisie" : jedn === "kg" ? "wszystko w kg i dag" : `wszystko w ${jedn}`;

  const wiersze = SKLADNIKI.map((s, i) => {
    const pot = s.potrzeba * blachy;
    const jp: Jedn = jedn === "przepis" ? s.jp : jedn;
    const jm: Jedn = jedn === "przepis" ? s.jm : jedn;
    const max = Math.max(pot, s.mamy, 1) * 1.06;
    const sc = bw / max;
    const y = top + i * rowH;
    const rozne = jedn === "przepis" && s.jp !== s.jm && s.mamy > 0;
    const diff = s.mamy - pot;
    const werdykt = rozne ? "? różne jednostki" : diff >= 0 ? `zostanie ${zapis(diff, jp)}` : `brakuje ${zapis(-diff, jp)}`;
    return { s, i, pot, potT: tw[i]!, jp, jm, sc, y, rozne, diff, werdykt };
  });

  return (
    <SvgStage ref={svgRef} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`${naglowek}, ${jOpis}`}>
      <SvgPart id="jednostka" anchor={[W - 26, 22]}>
        <text x={x0} y={28} fontSize={fit(naglowek, W * 0.5, 19, 14)} fontWeight={700} fill={P.text} fontFamily={FONT}>
          {naglowek}
        </text>
        <text x={x0} y={52} fontSize={fit(jOpis, W * 0.5, 15, 12)} fontWeight={600} fill={jedn === "przepis" ? P.warn : P.accent} fontFamily={FONT}>
          {jOpis}
        </text>
      </SvgPart>
      {/* legenda */}
      <g fontFamily={FONT} fontSize={13} fill={P.muted}>
        <rect x={W - 172} y={40} width={18} height={12} rx={3} fill={P.x} fillOpacity={0.6} />
        <text x={W - 148} y={51}>mamy</text>
        <rect x={W - 96} y={40} width={18} height={12} rx={3} fill="none" stroke={P.text} strokeWidth={1.6} strokeDasharray="4 3" />
        <text x={W - 72} y={51}>potrzeba</text>
      </g>

      <SvgPart id="mamy" anchor={[x0 + 12, top + 40]}>
        {wiersze.map((r) => (
          <g key={r.i}>
            <text x={x0} y={r.y + 16} fontSize={15} fontWeight={700} fill={P.text} fontFamily={FONT}>
              {r.s.nazwa}
            </text>
            <rect x={x0} y={r.y + 25} width={bw} height={26} rx={5} fill="rgba(242,241,248,0.04)" />
            {r.s.mamy > 0 && <rect x={x0} y={r.y + 25} width={r.s.mamy * r.sc} height={26} rx={5} fill={P.x} fillOpacity={0.55} />}
          </g>
        ))}
      </SvgPart>

      <SvgPart id="roznica" anchor={[x0 + bw - 12, top + 4]}>
        {wiersze.map((r) => {
          const a = Math.min(r.potT, r.s.mamy) * r.sc;
          const b = Math.max(r.potT, r.s.mamy) * r.sc;
          const brak = r.potT > r.s.mamy;
          return (
            <g key={r.i}>
              {!r.rozne && b - a > 1 && (
                <rect x={x0 + a} y={r.y + 25} width={b - a} height={26} rx={4} fill={brak ? P.warn : P.text} fillOpacity={brak ? 0.38 : 0.1} />
              )}
              <text
                x={x0 + bw}
                y={r.y + 16}
                textAnchor="end"
                fontSize={fit(r.werdykt, bw * 0.52, 15, 12)}
                fontWeight={700}
                fill={r.rozne ? P.dim : r.diff < 0 ? P.warn : P.accent}
                fontFamily={FONT}
              >
                {r.werdykt}
              </text>
            </g>
          );
        })}
      </SvgPart>

      <SvgPart id="potrzeba" anchor={[x0 + 40, top + rowH + 40]}>
        {wiersze.map((r) => {
          const opis = `potrzeba ${zapis(r.pot, r.jp)} · mamy ${zapis(r.s.mamy, r.jm)}${r.s.mamyOpis ? ` (${r.s.mamyOpis})` : ""}`;
          return (
            <g key={r.i}>
              <rect x={x0} y={r.y + 25} width={Math.max(2, r.potT * r.sc)} height={26} rx={5} fill="none" stroke={P.text} strokeWidth={1.8} strokeDasharray="5 4" />
              <text x={x0} y={r.y + 70} fontSize={fit(opis, bw, 14, 12)} fill={P.muted} fontFamily={FONT}>
                {opis}
              </text>
            </g>
          );
        })}
      </SvgPart>
    </SvgStage>
  );
}
