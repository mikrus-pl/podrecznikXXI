/**
 * Kolejka górska i słupki energii (SVG, fizyka kl. I LO: zasada zachowania energii, E_p i E_k).
 *
 * Wagonik puszczony bez prędkości z wybranej wysokości jedzie po falistym torze (dolina 0 m → wzniesienie 12 m →
 * dolina 4 m → ściana 22 m). Pod torem: odczyty (albo wzory z liczbami), przycisk z bilansem w liczbach i cztery żywe
 * słupki: energia potencjalna grawitacji, kinetyczna, rozproszona (ciepło) i ich stała suma. Tor jest narysowany w skali (1 : 1 w pionie i poziomie),
 * wagonik – powiększony.
 *
 * Fizyka (szczegóły i model toru: `kolejka-energii-wspolne.tsx`): g = 10 m/s², opory ruchu = stała siła równa
 * `tarcie` % ciężaru, skierowana przeciwnie do prędkości. Ruch całkowany numerycznie, prędkość z bilansu energii:
 *   E_p = m·g·(y − poziom),  E_rozpr = F_oporów · droga,  E_k = E_całk − E_p − E_rozpr = m·v²/2.
 * Ruch nie zależy od masy ani od poziomu odniesienia – zmiana tych suwaków nie przerywa jazdy, zmienia tylko słupki.
 * Liczby z lekcji: 500 kg z 20 m → na dole 100 kJ i 20 m/s; przy tarciu 10% → 81 kJ, 18 m/s, rozproszone 19 kJ.
 *
 * Elementy (id → YAML `parts`): "wagonik", "tor", "poziom-startu", "poziom-odniesienia",
 *   "energia-potencjalna", "energia-kinetyczna", "energia-rozproszona", "energia-calkowita", "bilans".
 *
 * Stan (`params` / `state` / `controls`):
 *   h        (20)    – wysokość startu w m (5…20); wagonik na starcie można też przeciągnąć po torze,
 *   masa     (500)   – masa wagonika w kg (250…750: od pustego do pełnego),
 *   tarcie   (0)     – opory ruchu w % ciężaru (0…20),
 *   poziom   (0)     – poziom odniesienia h = 0 w m nad dnem pierwszej doliny (0…20),
 *   jazda    (false) – odtwarzanie; MUSI być kontrolką (`type: toggle`), bo scena sama ją wyłącza po dojechaniu,
 *   do       ("koniec") – gdzie wagonik staje po puszczeniu: "dolina" | "szczyt" | "dolina2" | "zwrot" (pierwsze
 *                      chwilowe zatrzymanie) | "koniec" (aż stanie; bez tarcia – po powrocie na start; przy bardzo
 *                      małym tarciu film kończy się po ok. 60 s ruchu w punkcie zwrotnym, z dopiskiem na rysunku),
 *   wzory    (false) – zamiast odczytów h i v pokazuje wzory E_p = mgh i E_k = mv²/2 z podstawionymi liczbami,
 *                      a słupki podpisuje symbolami,
 *   odniesienie (false) – czy linię poziomu h = 0 można przeciągać (wtedy `poziom` powinien być kontrolką),
 *   odrazu   (false) – wagonik od razu stoi w miejscu `do` (krok przewodnika pokazuje gotowy stan, bez dojazdu),
 *   tempo    (1.5)   – ile razy szybciej od rzeczywistości biegnie film.
 */
import { useMemo, useRef, type PointerEvent as RPointerEvent } from "react";
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { useTween } from "../matematyka/wspolne-2d";
import { F, FONT, clamp, fmt, liczba, svgPoint, useElementSize, viewWidth } from "./svg-wspolne";
import {
  G,
  H_MAX,
  H_MIN,
  PlayButton,
  TOR_S,
  TOR_X,
  Txt,
  X_SZCZYT,
  Y_SZCZYT,
  fitFs,
  przejazdyOdcinkow,
  punktToru,
  stanWChwili,
  symuluj,
  usePlayhead,
  wysokoscToru,
  xPowrotu,
  type Postoj,
} from "./kolejka-energii-wspolne";

const H = 440;
/** kod kolorów energii – ten sam w obu scenach działu */
const KOL = { ep: F.violet, ek: F.cold, roz: F.hot, suma: F.accent } as const;
const N_ODC = 110;
/** stała skala słupków: 150 kJ (pełny wagonik 750 kg z 20 m) – podwojenie masy widać jako dwa razy wyższe słupki */
const E_STALA = 150;
/** ile metrów nad dnem doliny i pod nim mieści kadr toru */
const SWIAT_GORA = 24.2;
const SWIAT_DOL = 1.8;
const TLO = "#0f0e22";

const zero = (x: number) => (Math.abs(x) < 0.05 ? 0 : x);
/** energia w kJ z jednym miejscem po przecinku i prawdziwym minusem */
const kj = (x: number) => fmt(zero(x), 1).replace("-", "−");
const r1 = (x: number) => Math.round(x * 10) / 10;

export default function KolejkaEnergii() {
  const scene = useScene();
  const motion = scene.motion;
  const h = clamp(Number(useSceneValue("h", H_MAX)) || H_MAX, H_MIN, H_MAX);
  const masa = clamp(Number(useSceneValue("masa", 500)) || 500, 50, 2000);
  const tarcie = clamp(Number(useSceneValue("tarcie", 0)) || 0, 0, 30);
  const poziomCel = clamp(Number(useSceneValue("poziom", 0)) || 0, 0, H_MAX);
  const jazda = !!useSceneValue("jazda", false);
  const postoj = String(useSceneValue("do", "koniec")) as Postoj;
  const wzory = !!useSceneValue("wzory", false);
  const ruchomy = !!useSceneValue("odniesienie", false);
  const tempo = clamp(Number(useSceneValue("tempo", 1.5)) || 1.5, 0.25, 4);
  const odRazu = !!useSceneValue("odrazu", false);
  const f = tarcie / 100;
  const { setValue } = scene;

  const przejazd = useMemo(() => symuluj(h, f), [h, f]);
  const stop = postoj === "koniec" ? przejazd.tKoniec : (przejazd.chwile[postoj] ?? przejazd.tKoniec);
  const play = usePlayhead({
    playing: jazda,
    resetKey: `${h}|${f}|${scene.step}|${postoj}|${odRazu}`,
    end: przejazd.tKoniec,
    stop,
    rate: tempo,
    motion,
    odRazu,
    onDone: () => setValue("jazda", false),
  });
  const st = stanWChwili(przejazd, play.t);
  const tw2 = useTween([poziomCel, masa], 9, motion > 0);
  const poziom = tw2[0]!;
  const m = tw2[1]!;

  /* ── układ: tor u góry, pasek odczytów, bilans, słupki ── */
  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const W = viewWidth(size, H, 420, 900);
  const fs = W < 600 ? 16.5 : 15.5;
  const mX = 14;
  const k = Math.min((W - 2 * mX) / TOR_X, 6.2); // jednostek rysunku na metr
  const tw = TOR_X * k;
  const ox = (W - tw) / 2;
  const oy = 10 + SWIAT_GORA * k;
  const X = (x: number) => ox + x * k;
  const Y = (y: number) => oy - y * k;
  const yZiemi = Y(-1.1);
  // pod torem: dwa wiersze odczytów na całą szerokość, potem przycisk z bilansem, potem słupki
  const stripY = oy + SWIAT_DOL * k + 2;
  const btnY = stripY + 72;
  const bilY = btnY + 6;
  const barTop = btnY + 51;
  const barBot = H - 30;
  const Hb = barBot - barTop;
  const chW = Math.min(W - 2 * mX, 540);
  const chX = (W - chW) / 2;
  const colW = chW / 4;
  const bw = Math.min(54, colW * 0.5);

  const tor = useMemo(() => {
    const pkt = (s: number) => {
      const p = punktToru(s);
      return `${(ox + p.x * k).toFixed(1)},${(oy - p.y * k).toFixed(1)}`;
    };
    const L = TOR_S / N_ODC;
    const odc: string[] = [];
    for (let j = 0; j < N_ODC; j++) {
      let d = `M${pkt(j * L)}`;
      for (let q = 1; q <= 4; q++) d += ` L${pkt((j + q / 4) * L)}`;
      odc.push(d);
    }
    let cala = `M${pkt(0)}`;
    for (let i = 1; i <= 240; i++) cala += ` L${pkt((TOR_S * i) / 240)}`;
    const podpory: [number, number][] = [];
    for (let x = 3.5; x < TOR_X; x += 6.5) if (wysokoscToru(x) > 2.2) podpory.push([ox + x * k, oy - wysokoscToru(x) * k]);
    return { odc, cala, podpory };
  }, [k, ox, oy]);

  /* ── energie [kJ] ── */
  const Ec = (m * G * (h - poziom)) / 1000;
  const Ep = (m * G * (st.y - poziom)) / 1000;
  const Er = (f * m * G * st.d) / 1000;
  const Ek = Math.max(0, Ec - Ep - Er); // = m·v²/2
  // liczby w bilansie zaokrąglamy tak, żeby zawsze się sumowały
  const dEc = r1(Ec);
  const dEp = r1(Ep);
  const dEr = r1(Er);
  const dEk = Math.max(0, r1(dEc - dEp - dEr));
  const hRel = st.y - poziom;

  const spanCel = Math.max(E_STALA, (masa * G * (h + poziomCel)) / 1000);
  const span = useTween([spanCel], 7, motion > 0)[0]!;
  const y0 = barBot - (((m * G * poziom) / 1000) / span) * Hb; // linia zera przesuwa się razem z poziomem odniesienia
  const yE = (e: number) => clamp(y0 - (e / span) * Hb, barTop - 2, barBot + 2);

  const cieplo = f > 0 && st.d > 0 ? przejazdyOdcinkow(przejazd, play.t, st.s, N_ODC) : null;

  /* ── przeciąganie: wagonik na starcie (wysokość) i linia poziomu odniesienia ── */
  const drag = useRef<{ co: "wagonik" | "poziom"; x0: number; y0: number; moved: boolean } | null>(null);
  const naStarcie = play.naPoczatku && !jazda;
  const down = (co: "wagonik" | "poziom") => (e: RPointerEvent<SVGGElement>) => {
    if (co === "wagonik" && !naStarcie) return;
    drag.current = { co, x0: e.clientX, y0: e.clientY, moved: false };
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      /* wskaźnik bez przechwytywania – przeciąganie działa, dopóki kursor jest nad elementem */
    }
  };
  const move = (e: RPointerEvent<SVGGElement>) => {
    const g = drag.current;
    if (!g) return;
    if (!g.moved && Math.hypot(e.clientX - g.x0, e.clientY - g.y0) < 5) return;
    g.moved = true;
    const p = svgPoint(svgRef.current, e.clientX, e.clientY);
    if (!p) return;
    const yw = (oy - p.y) / k;
    if (g.co === "poziom") {
      const v = clamp(Math.round(yw), 0, H_MAX);
      if (v !== poziomCel) setValue("poziom", v);
    } else {
      const v = clamp(Math.round(yw - 2), H_MIN, H_MAX);
      if (v !== h) setValue("h", v);
    }
  };
  const up = (e: RPointerEvent<SVGGElement>) => {
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      /* nic do zwolnienia */
    }
    window.setTimeout(() => (drag.current = null), 0);
  };
  /** po przeciągnięciu kliknięcie nie wybiera elementu */
  const poDragu = (e: { stopPropagation(): void }) => {
    if (drag.current?.moved) e.stopPropagation();
  };

  /* ── wagonik ── */
  const cx = X(st.x);
  const cy = Y(st.y);
  const kat = (-Math.atan2(st.sin, st.cos) * 180) / Math.PI;
  const glowy = clamp(Math.round((masa - 250) / 125), 0, 4);
  const strzalka = st.v > 0.3 ? 4 + st.v * 1.3 : 0;
  const x0 = punktToru(przejazd.s0).x;
  const xP = xPowrotu(h);
  const yPoz = Y(poziom);

  const slupki = [
    { id: "energia-potencjalna", sym: "p", slowo: "potencjalna", val: Ep, disp: dEp, col: KOL.ep },
    { id: "energia-kinetyczna", sym: "k", slowo: "kinetyczna", val: Ek, disp: dEk, col: KOL.ek },
    { id: "energia-rozproszona", sym: "rozpr", slowo: "rozproszona", val: Er, disp: dEr, col: KOL.roz },
    { id: "energia-calkowita", sym: "całk", slowo: "razem", val: Ec, disp: dEc, col: KOL.suma },
  ] as const;

  const stanP = jazda ? "pauza" : play.naKoncu ? "powrot" : "start";
  const etykieta = jazda ? "Zatrzymaj wagonik" : play.naKoncu ? "Od początku" : play.naPoczatku ? "Puść wagonik" : "Jedź dalej";
  const nacisk = () => {
    if (jazda) setValue("jazda", false);
    else if (play.naKoncu) play.reset();
    else setValue("jazda", true);
  };

  /* ── pasek odczytów ── */
  const sx = ox;
  const sw = tw;
  const bilX = ox + 56 + (tw - 56) / 2; // środek bilansu: obok przycisku
  const mTxt = String(Math.round(m));
  const hTxt = hRel < -0.05 ? `(${fmt(hRel, 1).replace("-", "−")})` : fmt(zero(hRel), 1);
  const l1 = `Ep = mgh = ${mTxt} · 10 · ${hTxt} J = ${kj(dEp)} kJ`;
  const l2 = `Ek = mv²/2 = ${mTxt} · ${fmt(st.v, 1)}² / 2 J = ${kj(dEk)} kJ`;
  const fw = fitFs(Math.max(l1.length, l2.length) - 1, sw, fs, 13);
  const sub = (znak: string, fsz: number) => (
    <>
      E
      <tspan dy={fsz * 0.26} fontSize={fsz * 0.72}>
        {znak}
      </tspan>
      <tspan dy={-fsz * 0.26} fontSize={fsz}>
        {" "}
      </tspan>
    </>
  );

  return (
    <SvgStage ref={svgRef} viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Wagonik kolejki górskiej na falistym torze i słupki energii">
      {/* ziemia */}
      <rect x={ox - 8} y={yZiemi} width={tw + 16} height={Math.max(2, stripY - 6 - yZiemi)} fill="rgba(255,255,255,0.035)" />
      <line x1={ox - 8} x2={ox + tw + 8} y1={yZiemi} y2={yZiemi} stroke={F.line} strokeWidth={1.5} />

      <SvgPart id="tor" anchor={[X(X_SZCZYT), Y(Y_SZCZYT) + 30]}>
        {tor.podpory.map(([px, py], i) => (
          <line key={i} x1={px} x2={px} y1={py + 2} y2={yZiemi} stroke="rgba(255,255,255,0.11)" strokeWidth={1.4} />
        ))}
        <path d={tor.cala} fill="none" stroke="transparent" strokeWidth={18} />
        <path d={tor.cala} fill="none" stroke={F.metal} strokeOpacity={0.9} strokeWidth={3.4} strokeLinecap="round" strokeLinejoin="round" />
        {cieplo &&
          tor.odc.map((d, j) => {
            const n = cieplo[j]!;
            if (n <= 0) return null;
            return <path key={j} d={d} fill="none" stroke={KOL.roz} strokeOpacity={1 - Math.exp(-n * tarcie * 0.07)} strokeWidth={4.6} strokeLinecap="round" />;
          })}
      </SvgPart>

      <SvgPart id="poziom-startu" anchor={[Math.max(X(xP) - 34, X((x0 + xP) / 2) + 78), Y(h)]}>
        <line x1={X(x0)} x2={X(xP)} y1={Y(h)} y2={Y(h)} stroke="transparent" strokeWidth={16} />
        <line x1={X(x0) + 18} x2={X(xP)} y1={Y(h)} y2={Y(h)} stroke={KOL.suma} strokeOpacity={0.8} strokeWidth={1.8} strokeDasharray="4 5" />
        <Txt x={X((x0 + xP) / 2) + 8} y={Y(h) - 6} fs={fs - 1} c={KOL.suma} w={600} a="middle" halo>
          poziom startu
        </Txt>
      </SvgPart>

      <SvgPart id="poziom-odniesienia" anchor={[X(22), yPoz]}>
        <line x1={ox - 6} x2={ox + tw + 6} y1={yPoz} y2={yPoz} stroke={KOL.ep} strokeOpacity={0.85} strokeWidth={1.6} strokeDasharray="8 5" />
        <Txt x={ox + tw - (ruchomy ? 34 : 2)} y={yPoz - 6} fs={fs} c={KOL.ep} w={700} a="end" halo>
          h = 0
        </Txt>
        {ruchomy && (
          <g
            role="slider"
            tabIndex={0}
            aria-label="Poziom odniesienia – przeciągnij w górę albo w dół"
            aria-valuemin={0}
            aria-valuemax={H_MAX}
            aria-valuenow={poziomCel}
            style={{ cursor: "ns-resize", touchAction: "none", outline: "none" }}
            onKeyDown={(e) => {
              const krok = e.key === "ArrowUp" ? 1 : e.key === "ArrowDown" ? -1 : 0;
              if (!krok) return;
              e.preventDefault();
              const v = clamp(poziomCel + krok, 0, H_MAX);
              if (v !== poziomCel) setValue("poziom", v);
            }}
            onPointerDown={down("poziom")}
            onPointerMove={move}
            onPointerUp={up}
            onPointerCancel={up}
            onClick={poDragu}
          >
            <circle cx={ox + tw - 14} cy={yPoz} r={27} fill="transparent" />
            <circle cx={ox + tw - 14} cy={yPoz} r={13} fill={TLO} stroke={KOL.ep} strokeWidth={2} />
            <path d={`M${ox + tw - 14},${yPoz - 8.5} l4.6,5.4 h-9.2 Z M${ox + tw - 14},${yPoz + 8.5} l4.6,-5.4 h-9.2 Z`} fill={KOL.ep} />
          </g>
        )}
      </SvgPart>

      {/* koniec filmu, choć wagonik nie stanął na dobre */}
      {play.naKoncu && !przejazd.stoi && (
        <Txt x={W / 2} y={Y(h) + 18} fs={fs - 1.5} c={F.muted} w={500} a="middle" halo>
          {f === 0 ? "bez oporów jeździłby tak bez końca" : "wagonik wahałby się dalej, coraz niżej"}
        </Txt>
      )}

      {/* wysokość wagonika nad poziomem odniesienia */}
      {Math.abs(cy - yPoz) > 3 && (
        <g style={{ pointerEvents: "none" }}>
          <line x1={cx} x2={cx} y1={yPoz} y2={cy} stroke={KOL.ep} strokeWidth={1.8} />
          <line x1={cx - 5} x2={cx + 5} y1={yPoz} y2={yPoz} stroke={KOL.ep} strokeWidth={1.8} />
          {Math.abs(cy - yPoz) > 30 && (
            <Txt x={cx + (cx > ox + tw - 110 ? -8 : 7)} y={(cy + yPoz) / 2 + 6} fs={fs} c={KOL.ep} w={700} a={cx > ox + tw - 110 ? "end" : "start"} italic halo>
              h
            </Txt>
          )}
        </g>
      )}

      <SvgPart id="wagonik" anchor={cy - 48 >= 24 ? [clamp(cx, 26, W - 26), cy - 48] : [cx + 46, cy - 6]}>
        <g
          transform={`translate(${cx.toFixed(2)} ${cy.toFixed(2)}) rotate(${kat.toFixed(2)})`}
          style={{ cursor: naStarcie ? "grab" : "pointer", touchAction: naStarcie ? "none" : undefined }}
          onPointerDown={down("wagonik")}
          onPointerMove={move}
          onPointerUp={up}
          onPointerCancel={up}
          onClick={poDragu}
        >
          <circle cx={0} cy={-13} r={27} fill="transparent" />
          <g transform="scale(1.25)">
            {strzalka > 0 && (
              <g stroke={KOL.ek} fill={KOL.ek} strokeLinecap="round">
                <line x1={st.kier * 19} x2={st.kier * (19 + strzalka)} y1={-12} y2={-12} strokeWidth={2.8} />
                <path d={`M${st.kier * (26 + strzalka)},-12 l${-st.kier * 9},-5 v10 Z`} stroke="none" />
              </g>
            )}
            {Array.from({ length: glowy }, (_, i) => (
              <circle key={i} cx={-10.5 + i * 7} cy={-21.5} r={3.1} fill={F.muted} />
            ))}
            <rect x={-16} y={-18.5} width={32} height={12} rx={4.5} fill={F.text} />
            <rect x={-16} y={-10.5} width={32} height={4} rx={2} fill={F.metal} />
            <circle cx={-9} cy={-3.6} r={3.6} fill={F.ink} stroke={F.metal} strokeWidth={1.6} />
            <circle cx={9} cy={-3.6} r={3.6} fill={F.ink} stroke={F.metal} strokeWidth={1.6} />
          </g>
        </g>
      </SvgPart>

      {/* pasek: przycisk i odczyty */}
      <PlayButton cx={ox + 25} cy={btnY} stan={stanP} label={etykieta} onPress={nacisk} />
      {wzory ? (
        <g>
          <text x={sx} y={stripY + 17} fontSize={fw} fontFamily={FONT} fontWeight={600} fill={F.text} style={{ fontVariantNumeric: "tabular-nums" }}>
            <tspan fill={KOL.ep} fontWeight={700}>
              {sub("p", fw)}
            </tspan>
            <tspan fill={F.muted}> = mgh = </tspan>
            {mTxt} · 10 · {hTxt} J ={" "}
            <tspan fill={KOL.ep} fontWeight={700}>
              {kj(dEp)} kJ
            </tspan>
          </text>
          <text x={sx} y={stripY + 40} fontSize={fw} fontFamily={FONT} fontWeight={600} fill={F.text} style={{ fontVariantNumeric: "tabular-nums" }}>
            <tspan fill={KOL.ek} fontWeight={700}>
              {sub("k", fw)}
            </tspan>
            <tspan fill={F.muted}> = mv²/2 = </tspan>
            {mTxt} · {fmt(st.v, 1)}² / 2 J ={" "}
            <tspan fill={KOL.ek} fontWeight={700}>
              {kj(dEk)} kJ
            </tspan>
          </text>
        </g>
      ) : (
        <g>
          <Txt x={sx} y={stripY + 17} fs={fs} c={F.muted} w={500}>
            wysokość{" "}
            <tspan fill={KOL.ep} fontWeight={700}>
              h = {fmt(zero(hRel), 1).replace("-", "−")} m
            </tspan>
          </Txt>
          {sw > 300 && (
            <Txt x={ox + tw} y={stripY + 17} fs={fs} c={F.muted} w={500} a="end">
              masa {mTxt} kg
            </Txt>
          )}
          <Txt x={sx} y={stripY + 40} fs={fs} c={F.muted} w={500}>
            prędkość{" "}
            <tspan fill={KOL.ek} fontWeight={700}>
              v = {fmt(st.v, 1)} m/s
            </tspan>{" "}
            = {liczba(st.v * 3.6, 1)} km/h
          </Txt>
        </g>
      )}

      <SvgPart id="bilans" anchor={[Math.min(W - 26, bilX + 150), bilY - 6]}>
        <rect x={ox + 58} y={bilY - 22} width={tw - 58} height={32} fill="transparent" />
        <Txt x={bilX} y={bilY} fs={fs + 1} c={F.muted} w={600} a="middle">
          <tspan fill={KOL.ep} fontWeight={700}>
            {kj(dEp)}
          </tspan>
          {" + "}
          <tspan fill={KOL.ek} fontWeight={700}>
            {kj(dEk)}
          </tspan>
          {" + "}
          <tspan fill={KOL.roz} fontWeight={700}>
            {kj(dEr)}
          </tspan>
          {" = "}
          <tspan fill={KOL.suma} fontWeight={700}>
            {kj(dEc)} kJ
          </tspan>
        </Txt>
      </SvgPart>

      {/* słupki */}
      <line x1={chX} x2={chX + chW} y1={yE(Ec)} y2={yE(Ec)} stroke={KOL.suma} strokeOpacity={0.45} strokeWidth={1.4} strokeDasharray="3 6" />
      {slupki.map((b, i) => {
        const bx = chX + colW * (i + 0.5);
        const ye = yE(b.val);
        const top = Math.min(ye, y0);
        const hgt = Math.abs(ye - y0);
        return (
          <SvgPart key={b.id} id={b.id} anchor={[Math.max(24, bx - colW / 2), clamp(y0 - 24, barTop + 12, barBot - 24)]}>
            <rect x={bx - colW / 2 + 2} y={barTop - 18} width={colW - 4} height={H - barTop + 14} fill="transparent" />
            <rect x={bx - bw / 2} y={top} width={bw} height={Math.max(hgt, 1.5)} rx={Math.min(4, hgt / 2)} fill={b.col} fillOpacity={0.9} />
            <Txt x={bx} y={(b.val >= 0 ? top : y0) - 6} fs={fs} c={b.col} w={700} a="middle" halo>
              {kj(b.disp)} kJ
            </Txt>
            <text
              x={bx}
              y={H - 10}
              fontSize={wzory ? fs + 1 : fitFs(b.slowo.length, colW - 4, fs, 14)}
              textAnchor="middle"
              fontFamily={FONT}
              fontWeight={600}
              fill={F.muted}
              style={{ pointerEvents: "none" }}
            >
              {wzory ? sub(b.sym, fs + 1) : b.slowo}
            </text>
          </SvgPart>
        );
      })}
      <line x1={chX} x2={chX + chW} y1={y0} y2={y0} stroke={F.muted} strokeOpacity={0.7} strokeWidth={1.4} />
      <Txt x={chX + chW} y={y0 - 5} fs={fs - 2} c={F.dim} w={600} a="end">
        0
      </Txt>
    </SvgStage>
  );
}
