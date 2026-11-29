/**
 * Ogniwo Volty i ogniwo Daniella – jeden model z przełącznikiem (2D, SVG).
 *
 * Co widać: blaszka cynkowa (anoda, −) i miedziana (katoda, +), elektrolit, woltomierz dołączony do obu blaszek
 * oraz gałąź z wyłącznikiem i odbiornikiem. Przycisk „Zamknij obwód” (start / pauza / dalej) uruchamia przebieg (14 s):
 * elektrony płyną drutem od Zn do Cu, cynk się roztwarza (Zn → Zn²⁺ + 2e⁻), a na katodzie:
 *  - Volta (Zn | H⁺ | Cu, jedna zlewka z rozc. H₂SO₄): 2H⁺ + 2e⁻ → H₂↑; pęcherzyki stopniowo oblepiają miedź
 *    (polaryzacja) – napięcie spada poniżej wartości początkowej, elektrony zwalniają, odbiornik przygasa;
 *  - Daniell (Zn | Zn²⁺ || Cu²⁺ | Cu, dwie zlewki i klucz elektrolityczny): Cu²⁺ + 2e⁻ → Cu; na miedzi narasta
 *    świeża warstwa metalu, niebieski roztwór CuSO₄ blednie, napięcie stałe.
 * Liczby z lekcji: Volta ok. 0,85 V (lekcja: „zwykle ok. 0,8–1,0 V”, w zadaniu 0,85 V), Daniell ok. 1,1 V,
 * kanapka stosu z solanką i octem 0,65 V (`napiecie`), stos = `pary` × napięcie. O ile napięcie spada przy
 * polaryzacji, lekcja nie podaje – woltomierz pokazuje wtedy tylko „< wartość początkowa ↓”.
 * Umowność: liczba i wielkość drobin, tempo; klucz – sól nienazwana (kationy ku katodzie, aniony ku anodzie).
 *
 * Elementy (id → YAML `parts`): "anoda", "katoda", "elektrolit", "klucz", "woltomierz", "przewod", "rownania".
 * Stan (`controls` / `state` / `params`):
 *   ogniwo   ("volta")  – "volta" | "daniell",
 *   etap     ("start")  – "start" (obwód otwarty) | "praca" (chwilę po zamknięciu) | "koniec" (po dłuższej pracy);
 *                         stan pokazany bez ruchu, zanim uczeń kliknie przycisk,
 *   jony     (true)     – strzałki i podpisy ruchu jonów,
 *   podpisy  (true)     – znaki elektrod i równania połówkowe (false – zagadka w powtórce),
 *   pary     (1)        – liczba ogniw stosu Volty połączonych szeregowo (1–4), tylko dla "volta",
 *   napiecie (0.85)     – napięcie jednego ogniwa Volty w woltach.
 */
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { Guzik, napisGuzika, usePlay } from "../biologia/kosc-laboratorium-wspolne";
import { C, FONT, MONO, Zlewka, clamp, fmt, kolorPierwiastka, lerp, losowe } from "./svg-wspolne";
import { Babelek, Elektron, FS, Jon, Napis, Rown, naOdcinkach, ulamek } from "./ogniwo-volty-i-daniella-wspolne";

const VB = "0 0 600 600";
const DUR = 14;
const ZX = 150; // oś blaszki cynkowej
const CX = 450; // oś blaszki miedzianej
const EW = 36; // szerokość blaszki
const ETOP = 140;
const EBOT = 425;
const ZT = 200; // górna krawędź zlewek
const ZH = 260;
const POZIOM = 0.82;
const LT = ZT + ZH - ZH * 0.92 * POZIOM; // lustro cieczy
const DRUT_Y = 112;
const DRUT: [number, number][] = [
  [ZX, ETOP + 20],
  [ZX, DRUT_Y],
  [CX, DRUT_Y],
  [CX, ETOP + 20],
];
const K_H = kolorPierwiastka("H");
const K_ZN = kolorPierwiastka("Zn");
const K_CU = kolorPierwiastka("Cu");
const K_SO4 = kolorPierwiastka("S");
const K_SOL = "#c2a6d8";
const MIEDZ_SWIEZA = "#f2b08a";

/** jak daleko „przeszły” elektrony (pętle drutu) – w ogniwie Volty prąd słabnie po polaryzacji */
function faza(t: number, volta: boolean) {
  if (!volta) return 0.2 * t;
  return 0.2 * (t - (0.55 * t * t) / (2 * DUR));
}
function polaryzacja(p: number, volta: boolean) {
  return volta ? clamp((p - 0.3) / 0.7, 0, 1) : 0;
}

export default function OgniwoVoltyIDaniella() {
  const scene = useScene();
  const volta = String(useSceneValue<string>("ogniwo", "volta")) !== "daniell";
  const etap = String(useSceneValue<string>("etap", "start"));
  const jony = Boolean(useSceneValue<boolean>("jony", true));
  const podpisy = Boolean(useSceneValue<boolean>("podpisy", true));
  const paryRaw = Number(useSceneValue<number>("pary", 1)) || 1;
  const pary = volta ? clamp(Math.round(paryRaw), 1, 4) : 1;
  const u1 = Number(useSceneValue<number>("napiecie", 0.85)) || 0.85;
  const play = usePlay(`${volta}|${scene.step}|${etap}`, DUR, scene.motion > 0);
  const t = play.faza === "idle" ? (etap === "koniec" ? DUR : etap === "praca" ? DUR * 0.25 : 0) : play.t;
  const p = t / DUR;
  const plynie = t > 0;
  const pol = polaryzacja(p, volta);
  const ph = faza(t, volta);
  const btn = napisGuzika(play.faza, "Zamknij obwód", "Jeszcze raz");
  const odczyt = volta ? (pol > 0 ? `< ${fmt(u1 * pary, 2)} V ↓` : `${fmt(u1 * pary, 2)} V`) : "1,1 V";
  const rnd = losowe(volta ? 11 : 23);

  // jony w elektrolicie
  const kationy = [];
  const aniony = [];
  if (volta) {
    for (let i = 0; i < 6; i++) {
      const f = ulamek(rnd() + t * 0.09 * (1 - 0.5 * pol));
      const y0 = LT + 22 + rnd() * (EBOT - LT - 40);
      kationy.push(<Jon key={`h${i}`} x={lerp(ZX + 50, CX - EW / 2 - 12, f)} y={y0} kolor={K_H} znak="+" r={9} opacity={f > 0.9 ? (1 - f) / 0.1 : f < 0.08 ? f / 0.08 : 1} />);
    }
    for (let i = 0; i < 3; i++) {
      const f = ulamek(rnd() + t * 0.05);
      aniony.push(<Jon key={`s${i}`} x={lerp(CX - 50, ZX + EW / 2 + 16, f)} y={LT + 40 + i * 48 + rnd() * 10} kolor={K_SO4} znak="-" r={12} opacity={f > 0.9 ? (1 - f) / 0.1 : f < 0.08 ? f / 0.08 : 1} />);
    }
  } else {
    for (let i = 0; i < 5; i++) {
      const f = ulamek(rnd() + t * 0.07);
      const y0 = LT + 22 + rnd() * (EBOT - LT - 40);
      // ubywa jonów Cu²⁺: kolejne przestają wracać
      if (plynie && i >= 5 - Math.floor(p * 3.01)) {
        rnd();
        continue;
      }
      const lewa = i % 2 === 0;
      const x0 = lewa ? 365 + rnd() * 20 : 535 - rnd() * 15;
      const x1 = lewa ? CX - EW / 2 - 14 : CX + EW / 2 + 14;
      kationy.push(<Jon key={`c${i}`} x={lerp(x0, x1, plynie ? f : 0)} y={y0} kolor={K_CU} znak="+" r={11} opacity={plynie && f > 0.88 ? (1 - f) / 0.12 : 1} />);
    }
    aniony.push(<Jon key="s0" x={75} y={LT + 60} kolor={K_SO4} znak="-" r={12} />, <Jon key="s1" x={225} y={LT + 130} kolor={K_SO4} znak="-" r={12} />, <Jon key="s2" x={395} y={LT + 135} kolor={K_SO4} znak="-" r={12} />, <Jon key="s3" x={520} y={LT + 50} kolor={K_SO4} znak="-" r={12} />);
  }
  // kationy cynku odchodzące z anody
  const cynk = [];
  for (let i = 0; i < 4; i++) {
    const pi = (i + 0.4) / 4.6;
    if (p <= pi) continue;
    const d = p - pi;
    const wPrawo = volta || i % 2 === 0;
    cynk.push(<Jon key={`z${i}`} x={wPrawo ? ZX + EW / 2 + 8 + Math.min(70, 150 * d) : ZX - EW / 2 - 8 - Math.min(60, 130 * d)} y={LT + 30 + i * 36} kolor={K_ZN} znak="+" r={11} />);
  }
  // elektrony w drucie
  const elektrony = [];
  if (plynie) {
    for (let i = 0; i < 7; i++) {
      const [x, y] = naOdcinkach(DRUT, ulamek(i / 7 + ph));
      elektrony.push(<Elektron key={i} x={x} y={y} r={7} />);
    }
  }
  // pęcherzyki H₂ (Volta): unoszące się i przyklejone do katody
  const babelki = [];
  if (volta && plynie) {
    for (let i = 0; i < 4; i++) {
      const f = ulamek(i / 4 + ph * 1.6);
      babelki.push(<Babelek key={`r${i}`} x={CX - EW / 2 - 8 - (i % 2) * 7} y={lerp(EBOT - 20 - i * 22, LT + 4, f)} r={4 + (i % 3)} opacity={(f > 0.85 ? (1 - f) / 0.15 : 1) * (1 - 0.6 * pol)} />);
    }
    const n = Math.floor(pol * 16);
    for (let i = 0; i < n; i++) {
      const lewa = i % 2 === 0;
      babelki.push(<Babelek key={`p${i}`} x={lewa ? CX - EW / 2 - 5 : CX + EW / 2 + 5} y={LT + 16 + Math.floor(i / 2) * 18 + (lewa ? 0 : 9)} r={6} />);
    }
  }
  const ubytek = 17 * p; // roztwarzanie cynku (od strony roztworu)
  const narost = volta ? 0 : 3 + 9 * p; // świeża miedź (Daniell)
  const zdarzenia = Math.floor(ph * 7);

  const elektrolit = volta ? (
    <Zlewka x={60} y={ZT} w={480} h={ZH} poziom={POZIOM} podzialka={false} />
  ) : (
    <>
      <Zlewka x={40} y={ZT} w={220} h={ZH} poziom={POZIOM} podzialka={false} />
      <Zlewka x={340} y={ZT} w={220} h={ZH} poziom={POZIOM} podzialka={false} ciecz={`rgba(74,140,255,${fmt2(0.42 - 0.27 * p)})`} />
    </>
  );

  return (
    <SvgStage viewBox={VB} role="img" aria-label={`${volta ? "Ogniwo Volty: cynk i miedź w rozcieńczonym kwasie" : "Ogniwo Daniella: cynk w roztworze siarczanu cynku, miedź w roztworze siarczanu miedzi, klucz elektrolityczny"}. Woltomierz: ${odczyt}.`}>
      <Napis x={14} y={32} color={C.text} size={FS.txt} weight={700}>
        {volta ? (pary > 1 ? `stos Volty: ${pary} ${pary < 5 ? "pary" : "par"}` : "ogniwo Volty") : "ogniwo Daniella"}
      </Napis>
      {volta && pary > 1 ? (
        <Napis x={14} y={60}>{`${pary} × ${fmt(u1, 2)} V (szeregowo)`}</Napis>
      ) : (
        <Rown x={14} y={60} s={volta ? "Zn | H^{+} | Cu" : "Zn | Zn^{2+} || Cu^{2+} | Cu"} anchor="start" color={C.muted} weight={500} size={volta ? FS.small : 19} />
      )}
      {volta && pol > 0 && podpisy && (
        <>
          <Napis x={586} y={32} anchor="end" color={C.plus} weight={700}>
            napięcie spada:
          </Napis>
          <Napis x={586} y={60} anchor="end" color={C.plus}>
            polaryzacja katody
          </Napis>
        </>
      )}

      <SvgPart id="elektrolit" anchor={[300, ZT + ZH - 34]}>
        {elektrolit}
        {kationy}
        {aniony}
        {cynk}
        {jony && volta && (
          <>
            <Napis x={300} y={LT + 34} anchor="middle" color={C.plus}>
              kationy →
            </Napis>
            <Napis x={300} y={EBOT + 6} anchor="middle" color={C.minus}>
              ← aniony
            </Napis>
          </>
        )}
      </SvgPart>

      {!volta && (
        <SvgPart id="klucz" anchor={[300, 180]}>
          <path d="M235,340 L235,198 Q235,180 253,180 L347,180 Q365,180 365,198 L365,340" fill="none" stroke={C.szklo} strokeWidth={26} strokeLinejoin="round" />
          <path d="M235,340 L235,198 Q235,180 253,180 L347,180 Q365,180 365,198 L365,340" fill="none" stroke="#2a2b45" strokeWidth={21} strokeLinejoin="round" />
          {[0, 1].map((i) => {
            const f = plynie ? ulamek(i / 2 + ph * 0.6) : i / 2 + 0.2;
            const [x, y] = naOdcinkach(
              [
                [235, 330],
                [235, 180],
                [365, 180],
                [365, 330],
              ],
              f,
            );
            const [x2, y2] = naOdcinkach(
              [
                [365, 330],
                [365, 180],
                [235, 180],
                [235, 330],
              ],
              ulamek(f + 0.27),
            );
            return (
              <g key={i}>
                <Jon x={x} y={y} kolor={K_SOL} znak="+" r={8} />
                <Jon x={x2} y={y2} kolor={K_SOL} znak="-" r={8} />
              </g>
            );
          })}
          {jony && (
            <>
              <Napis x={300} y={224} anchor="middle" color={C.plus} size={19}>
                kationy →
              </Napis>
              <Napis x={300} y={250} anchor="middle" color={C.minus} size={19}>
                ← aniony
              </Napis>
            </>
          )}
        </SvgPart>
      )}

      <SvgPart id="anoda" anchor={[ZX - 44, 230]}>
        <rect x={ZX - EW / 2} y={ETOP} width={EW} height={LT - ETOP + 2} fill={K_ZN} stroke="rgba(255,255,255,0.5)" strokeWidth={1.4} />
        <rect x={ZX - EW / 2 + (volta ? 0 : ubytek / 2)} y={LT} width={EW - ubytek} height={EBOT - LT} fill={K_ZN} stroke="rgba(255,255,255,0.5)" strokeWidth={1.4} />
        <text x={ZX} y={ETOP + 60} textAnchor="middle" fontSize={FS.small} fontWeight={800} fill={C.ink} fontFamily={FONT} pointerEvents="none">
          Zn
        </text>
        {podpisy && (
          <Napis x={14} y={172} color={C.minus} weight={700}>
            anoda (−)
          </Napis>
        )}
      </SvgPart>

      <SvgPart id="katoda" anchor={[CX + 44, 230]}>
        {narost > 0 && <rect x={CX - EW / 2 - narost} y={LT} width={EW + 2 * narost} height={EBOT - LT + narost} rx={3} fill={MIEDZ_SWIEZA} opacity={plynie ? 1 : 0} />}
        <rect x={CX - EW / 2} y={ETOP} width={EW} height={EBOT - ETOP} fill={K_CU} stroke="rgba(255,255,255,0.5)" strokeWidth={1.4} />
        <text x={CX} y={ETOP + 60} textAnchor="middle" fontSize={FS.small} fontWeight={800} fill={C.ink} fontFamily={FONT} pointerEvents="none">
          Cu
        </text>
        {babelki}
        {podpisy && (
          <Napis x={586} y={172} anchor="end" color={C.plus} weight={700}>
            katoda (+)
          </Napis>
        )}
      </SvgPart>

      <SvgPart id="przewod" anchor={[190, DRUT_Y]}>
        <polyline points={`${ZX},${ETOP} ${ZX},${DRUT_Y} 255,${DRUT_Y}`} fill="none" stroke={C.metal} strokeWidth={3} />
        <polyline points={`295,${DRUT_Y} ${CX},${DRUT_Y} ${CX},${ETOP}`} fill="none" stroke={C.metal} strokeWidth={3} />
        {/* wyłącznik */}
        <line x1={255} y1={DRUT_Y} x2={plynie ? 295 : 290} y2={plynie ? DRUT_Y : DRUT_Y - 22} stroke={C.accent} strokeWidth={4} strokeLinecap="round" />
        <circle cx={255} cy={DRUT_Y} r={4.5} fill={C.accent} />
        <circle cx={295} cy={DRUT_Y} r={4.5} fill={C.accent} />
        {/* odbiornik */}
        <circle cx={335} cy={DRUT_Y} r={15} fill={C.ink} stroke={C.metal} strokeWidth={2.4} />
        <circle cx={335} cy={DRUT_Y} r={15} fill={C.light} opacity={plynie ? 0.75 * (1 - 0.7 * pol) : 0} />
        <path d={`M325,${DRUT_Y - 10} L345,${DRUT_Y + 10} M345,${DRUT_Y - 10} L325,${DRUT_Y + 10}`} stroke={C.metal} strokeWidth={2} />
        {elektrony}
        {plynie && podpisy && <Rown x={410} y={DRUT_Y - 12} s="e^{-} →" color={C.elektron} />}
      </SvgPart>

      <SvgPart id="woltomierz" anchor={[368, 18]}>
        <polyline points={`225,${DRUT_Y} 225,44 245,44`} fill="none" stroke={C.metal} strokeWidth={2} />
        <polyline points={`355,44 375,44 375,${DRUT_Y}`} fill="none" stroke={C.metal} strokeWidth={2} />
        <circle cx={225} cy={DRUT_Y} r={4} fill={C.metal} />
        <circle cx={375} cy={DRUT_Y} r={4} fill={C.metal} />
        <rect x={pol > 0 ? 222 : 245} y={14} width={pol > 0 ? 156 : 110} height={56} rx={10} fill={C.ink} stroke={C.accent} strokeWidth={2} />
        <text x={300} y={51} textAnchor="middle" fontSize={FS.big} fontWeight={700} fill={C.accent} fontFamily={MONO} pointerEvents="none">
          {odczyt}
        </text>
      </SvgPart>

      {podpisy && (
        <SvgPart id="rownania" anchor={[300, 470]}>
          <Rown x={ZX} y={490} s="Zn → Zn^{2+} + 2e^{-}" />
          <Napis x={ZX} y={516} anchor="middle" color={C.minus}>
            utlenianie
          </Napis>
          <Rown x={CX} y={490} s={volta ? "2H^{+} + 2e^{-} → H_{2}↑" : "Cu^{2+} + 2e^{-} → Cu"} />
          <Napis x={CX} y={516} anchor="middle" color={C.plus}>
            redukcja
          </Napis>
          {plynie && <Rown x={300} y={516} s={`${2 * zdarzenia} e^{-}`} color={C.elektron} />}
        </SvgPart>
      )}

      <Guzik x={14} y={544} w={250} h={50} label={btn} onClick={play.toggle} />
      {/* legenda drobin */}
      <Jon x={292} y={556} kolor={volta ? K_H : K_CU} znak="+" r={9} />
      <Rown x={308} y={563} s={volta ? "H^{+}" : "Cu^{2+}"} anchor="start" color={C.muted} weight={500} />
      <Jon x={440} y={556} kolor={K_SO4} znak="-" r={9} />
      <Rown x={456} y={563} s="SO_{4}^{2-}" anchor="start" color={C.muted} weight={500} />
      <Jon x={292} y={584} kolor={K_ZN} znak="+" r={9} />
      <Rown x={308} y={591} s="Zn^{2+}" anchor="start" color={C.muted} weight={500} />
      <Elektron x={440} y={584} r={7} />
      <Rown x={456} y={591} s="e^{-} (elektron)" anchor="start" color={C.muted} weight={500} />
    </SvgStage>
  );
}

function fmt2(x: number) {
  return clamp(x, 0, 1).toFixed(2);
}
