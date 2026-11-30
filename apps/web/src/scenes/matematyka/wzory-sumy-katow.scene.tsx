/**
 * Wzory na sumę i różnicę kątów (SVG) – zespół R3a, matematyka LO kl. III, zakres rozszerzony:
 * „Wzory na sinus, cosinus i tangens sumy, różnicy oraz kąta podwojonego”.
 *
 * Tryby (`tryb`):
 *  „suma”    – kontrprzykład z początku lekcji: na okręgu jednostkowym wysokości sin α i sin β oraz sin(α + β);
 *              obok dwa słupki w tej samej skali: sin α + sin β (jeden na drugim) i sin(α + β). Kreska na poziomie 1
 *              pokazuje, że suma sinusów potrafi wyjść ponad 1 – a sinus żadnego kąta nie może.
 *  „cieciwa” – wyprowadzenie wzoru na cos(α − β) dokładnie tak jak w lekcji: punkty A = (cos α, sin α)
 *              i B = (cos β, sin β), cięciwa AB. Suwak `obrot` (0–1) obraca cięciwę o kąt −β: B trafia w B′ = (1, 0),
 *              A w A′ = (cos(α − β), sin(α − β)). Obrót nie zmienia długości, więc |AB|² policzone ze współrzędnych
 *              A i B równa się |A′B′|² = 2 − 2cos(α − β). Punkty A i B przeciąga się po okręgu.
 *
 * Elementy (id → YAML `parts`):
 *   suma:    "okrag", "sinus-alfa", "sinus-beta", "sinus-sumy", "slupki", "poziom-1";
 *   cieciwa: "okrag", "punkt-a", "punkt-b", "cieciwa", "kat-roznicy", "obrocona", "rachunek".
 * Stan (`params` / `state` / `controls`):
 *   tryb ("cieciwa" | "suma"), alfa, beta (stopnie; w trybie „suma” 0–90),
 *   obrot (0–1: jaka część obrotu o −β została wykonana; tryb „cieciwa”).
 */
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { FONT, P, liczba } from "./plansza";
import { useTween } from "./wspolne-2d";
import { useDrag } from "./zegar-skoki-wspolne";
import { Label, RAD, angleOf, arcPath, stopnie } from "./trygonometria-trojkata-wspolne";
import { Naglowek, Osie, Panel, Uchwyt, clamp, num, sinCos, spirala, ukladZRamka, useKadr, wybor, wysPanelu, type Wiersz } from "./okrag-jednostkowy-i-sinusoida-wspolne";

const BG = "#0b0a1c";
const l3 = (v: number) => liczba(v, 3);
const rowne = (v: number) => (Math.abs(v * 1000 - Math.round(v * 1000)) < 1e-6 ? "=" : "≈");
const snap5 = (d: number) => {
  const k15 = Math.round(d / 15) * 15;
  return Math.abs(d - k15) < 3 ? k15 : Math.round(d);
};

export default function WzorySumyKatow() {
  const tryb = wybor(useSceneValue<unknown>("tryb", "cieciwa"), ["cieciwa", "suma"] as const, "cieciwa");
  return tryb === "suma" ? <Suma /> : <Cieciwa />;
}

/* ───────────────────────── cięciwa obracana o −β ───────────────────────── */

function Cieciwa() {
  const scene = useScene();
  const alfaIn = clamp(num(useSceneValue<unknown>("alfa", 110), 110), 0, 360);
  const betaIn = clamp(num(useSceneValue<unknown>("beta", 40), 40), 0, 360);
  const obrotIn = clamp(num(useSceneValue<unknown>("obrot", 0), 0), 0, 1);
  const { ref, W, H, tel } = useKadr();
  const fs = 15;
  const motion = scene.motion > 0;
  const [alfa, beta] = useTween([alfaIn, betaIn], 10, motion) as [number, number];
  const [t] = useTween([obrotIn], 2.6, motion) as [number];

  const [sa, ca] = sinCos(alfaIn);
  const [sb, cb] = sinCos(betaIn);
  const roznica = alfaIn - betaIn;
  const [, cr] = sinCos(roznica);
  const ab2 = (ca - cb) ** 2 + (sa - sb) ** 2;
  const koniec = obrotIn > 0.999;

  const rows: Wiersz[] = [
    { t: `A = (${l3(ca)}; ${l3(sa)}),  B = (${l3(cb)}; ${l3(sb)})`, c: P.text, part: "cieciwa" },
    { t: `|AB|² = (cos α − cos β)² + (sin α − sin β)² ${rowne(ab2)} ${l3(ab2)}`, c: P.text, part: "cieciwa" },
    koniec
      ? { t: `|A′B′|² = 2 − 2cos(α − β) ${rowne(2 - 2 * cr)} ${l3(2 - 2 * cr)}`, c: P.accent, part: "obrocona" }
      : { t: "obrót nie zmienia długości: |A′B′| = |AB|", c: P.muted, part: "obrocona" },
    {
      t: (
        <>
          <tspan fill={P.x}>{`cos α cos β`}</tspan>
          <tspan>{" + "}</tspan>
          <tspan fill={P.y}>{`sin α sin β`}</tspan>
          <tspan>{` ${rowne(ca * cb + sa * sb)} `}</tspan>
          <tspan fill={P.accent}>{l3(ca * cb + sa * sb)}</tspan>
        </>
      ),
      part: "rachunek",
      znacznik: true,
    },
    { t: `cos(α − β) = cos ${stopnie(roznica)} ${rowne(cr)} ${l3(cr)}`, c: P.accent, part: "rachunek" },
  ];
  const rowsTel: Wiersz[] = tel ? rows.filter((_, i) => i !== 0) : rows;

  const rowH = 24;
  const headH = tel ? 54 : 62;
  const panelH = wysPanelu(rowsTel.length, rowH);
  const u = ukladZRamka(W, H, tel, headH, panelH);
  const { cx, cy, R } = u;
  const pkt = (d: number): [number, number] => [cx + R * Math.cos(d * RAD), cy - R * Math.sin(d * RAD)];

  const dragA = useDrag(ref, (pt) => {
    const v = snap5(angleOf(cx, cy, pt.x, pt.y));
    if (v !== alfaIn) scene.setValue("alfa", v % 360);
  });
  const dragB = useDrag(ref, (pt) => {
    const v = snap5(angleOf(cx, cy, pt.x, pt.y));
    if (v !== betaIn) scene.setValue("beta", v % 360);
  });

  const [ax, ay] = pkt(alfa);
  const [bx, by] = pkt(beta);
  const [a2x, a2y] = pkt(alfa - beta * t);
  const [b2x, b2y] = pkt(beta - beta * t);
  const widacObrot = t > 0.004;
  const arcR = clamp(R * 0.3, 20, 40);
  // łuk kąta α − β: od ramienia OB do ramienia OA (dla α < β w drugą stronę)
  const lukKata = (od: number, doK: number) => (doK >= od ? arcPath(cx, cy, arcR, od, doK) : arcPath(cx, cy, arcR, doK, od));
  const srodek = (od: number, doK: number): [number, number] => {
    const m = ((od + doK) / 2) * RAD;
    return [cx + (arcR + 17) * Math.cos(m), cy - (arcR + 17) * Math.sin(m)];
  };
  const [k1x, k1y] = srodek(beta, alfa);
  const [k2x, k2y] = srodek(beta - beta * t, alfa - beta * t);
  const etyk = (x: number, y: number, d: number, txt: string, color: string) => (
    <Label x={x + 20 * Math.cos(d * RAD)} y={y - 20 * Math.sin(d * RAD)} color={color} size={fs}>
      {txt}
    </Label>
  );

  return (
    <SvgStage ref={ref} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Cięciwa AB dla α = ${stopnie(alfaIn)} i β = ${stopnie(betaIn)} obracana o −β`}>
      <Naglowek l1={`α = ${stopnie(alfaIn)},  β = ${stopnie(betaIn)},  α − β = ${stopnie(roznica)}`} l2={koniec ? "po obrocie o −β: B′ = (1, 0), A′ leży pod kątem α − β" : "cięciwa AB łączy punkty kątów α i β"} fs={fs} tel={tel} />
      <Osie cx={cx} cy={cy} R={R} fs={fs} zapas={0.22} />
      <SvgPart id="okrag" anchor={[cx + R * Math.cos(250 * RAD), cy - R * Math.sin(250 * RAD)]}>
        <circle cx={cx} cy={cy} r={R} fill="none" stroke={P.line} strokeWidth={2} />
      </SvgPart>

      <SvgPart id="kat-roznicy">
        <path d={lukKata(beta, alfa)} fill="none" stroke={P.accent} strokeWidth={2.2} strokeOpacity={widacObrot ? 0.45 : 1} />
        {!widacObrot && Math.abs(alfa - beta) > 18 && (
          <Label x={k1x} y={k1y} color={P.accent} size={fs - 2}>
            α − β
          </Label>
        )}
      </SvgPart>
      <SvgPart id="cieciwa">
        <line x1={cx} y1={cy} x2={ax} y2={ay} stroke={P.text} strokeWidth={2} strokeOpacity={widacObrot ? 0.5 : 1} />
        <line x1={cx} y1={cy} x2={bx} y2={by} stroke={P.text} strokeWidth={2} strokeOpacity={widacObrot ? 0.5 : 1} />
        <line x1={ax} y1={ay} x2={bx} y2={by} stroke={P.y} strokeWidth={4.5} strokeLinecap="round" strokeOpacity={widacObrot ? 0.55 : 1} />
      </SvgPart>
      {widacObrot && (
        <SvgPart id="obrocona">
          <path d={spirala(cx, cy, R + 12, -beta * t, 0)} transform={`rotate(${-beta} ${cx} ${cy})`} fill="none" stroke={P.accent} strokeWidth={1.6} strokeDasharray="5 6" strokeOpacity={0.8} />
          <path d={lukKata(beta - beta * t, alfa - beta * t)} fill="none" stroke={P.accent} strokeWidth={2.2} />
          {Math.abs(alfa - beta) > 18 && (
            <Label x={k2x} y={k2y} color={P.accent} size={fs - 2}>
              α − β
            </Label>
          )}
          <line x1={cx} y1={cy} x2={a2x} y2={a2y} stroke={P.text} strokeWidth={2} />
          <line x1={cx} y1={cy} x2={b2x} y2={b2y} stroke={P.text} strokeWidth={2} />
          <line x1={a2x} y1={a2y} x2={b2x} y2={b2y} stroke={P.accent} strokeWidth={4.5} strokeLinecap="round" />
          <circle cx={a2x} cy={a2y} r={6.5} fill={BG} stroke={P.accent} strokeWidth={2.6} />
          <circle cx={b2x} cy={b2y} r={6.5} fill={BG} stroke={P.accent} strokeWidth={2.6} />
          {etyk(a2x, a2y, alfa - beta * t, "A′", P.accent)}
          {etyk(b2x, b2y, beta - beta * t - (t > 0.9 ? 18 : 0), "B′", P.accent)}
        </SvgPart>
      )}
      <circle cx={cx} cy={cy} r={3.5} fill={P.text} pointerEvents="none" />
      <SvgPart id="punkt-a">{etyk(ax, ay, alfa, "A", P.text)}</SvgPart>
      <SvgPart id="punkt-b">{etyk(bx, by, beta, "B", P.text)}</SvgPart>
      <Uchwyt x={ax} y={ay} handlers={dragA.handlers} aria="Punkt A – przeciągnij po okręgu" color={P.y} />
      <Uchwyt x={bx} y={by} handlers={dragB.handlers} aria="Punkt B – przeciągnij po okręgu" color={P.y} />
      <Panel x={u.px} y={u.py} w={u.pw} rows={rowsTel} fs={tel ? fs - 2 : fs - 1} rowH={rowH} />
    </SvgStage>
  );
}

/* ───────────────────────── kontrprzykład: sin(α + β) a sin α + sin β ───────────────────────── */

function Suma() {
  const scene = useScene();
  const alfaIn = clamp(num(useSceneValue<unknown>("alfa", 30), 30), 0, 90);
  const betaIn = clamp(num(useSceneValue<unknown>("beta", 60), 60), 0, 90);
  const { ref, W, H, tel } = useKadr();
  const fs = 15;
  const [alfa, beta] = useTween([alfaIn, betaIn], 9, scene.motion > 0) as [number, number];
  const [sa] = sinCos(alfaIn);
  const [sb] = sinCos(betaIn);
  const [ss] = sinCos(alfaIn + betaIn);
  const suma = sa + sb;
  const ponad = suma > 1 + 1e-9;

  const rows: Wiersz[] = [
    {
      t: (
        <>
          <tspan fill={P.y}>{`sin α + sin β ${rowne(sa) === "=" && rowne(sb) === "=" ? "=" : "≈"} ${l3(sa)} + ${l3(sb)} = `}</tspan>
          <tspan fill={ponad ? P.warn : P.text}>{l3(suma)}</tspan>
        </>
      ),
      part: "slupki",
    },
    { t: `sin(α + β) = sin ${stopnie(alfaIn + betaIn)} ${rowne(ss)} ${l3(ss)}`, c: P.accent, part: "sinus-sumy" },
    ponad
      ? { t: "suma wyszła ponad 1 – to nie może być sinus", c: P.warn, part: "poziom-1" }
      : { t: Math.abs(suma - ss) < 5e-4 ? "tu akurat równe – ale to wyjątek, nie reguła" : "dwie różne liczby: sinus nie jest addytywny", c: P.muted, part: "poziom-1" },
  ];

  const rowH = 24;
  const headH = tel ? 54 : 62;
  const panelH = wysPanelu(rows.length, rowH);
  /* koło po lewej, słupki po prawej w tej samej skali (oś słupków na wysokości osi OX); ramka pod spodem */
  const slW = tel ? 112 : 150;
  const R = clamp(Math.min((W - slW - 110) / 2, (H - headH - panelH - 40) / 3.15), 44, 130);
  const cx = 44 + R + (tel ? 0 : Math.max(0, (W - slW - 110 - 2 * R) / 3));
  const cy = headH + 10 + 2.05 * R;
  const sx = W - slW - 10;
  const bw = tel ? 34 : 44;
  const x1 = sx + 14;
  const x2 = sx + slW - bw - 6;
  const pkt = (d: number): [number, number] => [cx + R * Math.cos(d * RAD), cy - R * Math.sin(d * RAD)];
  const [ax, ay] = pkt(alfa);
  const [bx, by] = pkt(beta);
  const [cxS, cyS] = pkt(alfa + beta);
  const ha = R * Math.sin(alfa * RAD);
  const hb = R * Math.sin(beta * RAD);
  const hs = R * Math.sin((alfa + beta) * RAD);

  const dragA = useDrag(ref, (pt) => {
    const v = clamp(snap5(angleOf(cx, cy, pt.x, pt.y) > 270 ? 0 : angleOf(cx, cy, pt.x, pt.y)), 0, 90);
    if (v !== alfaIn) scene.setValue("alfa", v);
  });
  const dragB = useDrag(ref, (pt) => {
    const v = clamp(snap5(angleOf(cx, cy, pt.x, pt.y) > 270 ? 0 : angleOf(cx, cy, pt.x, pt.y)), 0, 90);
    if (v !== betaIn) scene.setValue("beta", v);
  });

  return (
    <SvgStage ref={ref} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Porównanie sin(α + β) i sin α + sin β dla α = ${stopnie(alfaIn)}, β = ${stopnie(betaIn)}`}>
      <Naglowek l1={`α = ${stopnie(alfaIn)},  β = ${stopnie(betaIn)}`} l2="czy sin(α + β) to sin α + sin β?" fs={fs} tel={tel} />
      <Osie cx={cx} cy={cy} R={R} fs={fs} zapas={0.2} />
      <SvgPart id="okrag" anchor={[cx + R * Math.cos(225 * RAD), cy - R * Math.sin(225 * RAD)]}>
        <circle cx={cx} cy={cy} r={R} fill="none" stroke={P.line} strokeWidth={2} />
      </SvgPart>
      <SvgPart id="sinus-sumy">
        <line x1={cx} y1={cy} x2={cxS} y2={cyS} stroke={P.accent} strokeWidth={2} />
        <line x1={cxS} y1={cy} x2={cxS} y2={cyS} stroke={P.accent} strokeWidth={5} strokeLinecap="round" />
        <circle cx={cxS} cy={cyS} r={6} fill={BG} stroke={P.accent} strokeWidth={2.6} />
        <Label x={cxS + 24 * Math.cos((alfa + beta) * RAD)} y={cyS - 20 * Math.sin((alfa + beta) * RAD)} color={P.accent} size={fs - 2}>
          α + β
        </Label>
      </SvgPart>
      <SvgPart id="sinus-alfa">
        <line x1={cx} y1={cy} x2={ax} y2={ay} stroke={P.text} strokeWidth={2} />
        <line x1={ax} y1={cy} x2={ax} y2={ay} stroke={P.y} strokeWidth={5} strokeLinecap="round" />
        <Label x={ax + 18 * Math.cos(alfa * RAD)} y={ay - 18 * Math.sin(alfa * RAD)} size={fs - 1}>
          α
        </Label>
      </SvgPart>
      <SvgPart id="sinus-beta">
        <line x1={cx} y1={cy} x2={bx} y2={by} stroke={P.text} strokeWidth={2} />
        <line x1={bx} y1={cy} x2={bx} y2={by} stroke={P.x} strokeWidth={5} strokeLinecap="round" />
        <Label x={bx + 18 * Math.cos(beta * RAD)} y={by - 18 * Math.sin(beta * RAD)} size={fs - 1}>
          β
        </Label>
      </SvgPart>
      <circle cx={cx} cy={cy} r={3.5} fill={P.text} pointerEvents="none" />
      <Uchwyt x={ax} y={ay} handlers={dragA.handlers} aria="Punkt kąta α – przeciągnij po okręgu" color={P.y} r={7} />
      <Uchwyt x={bx} y={by} handlers={dragB.handlers} aria="Punkt kąta β – przeciągnij po okręgu" color={P.x} r={7} />

      {/* słupki w skali okręgu: 1 = promień */}
      <SvgPart id="slupki">
        <line x1={sx} y1={cy} x2={sx + slW} y2={cy} stroke={P.faint} strokeWidth={1.4} />
        <rect x={x1} y={cy - ha} width={bw} height={Math.max(0, ha)} fill={P.y} fillOpacity={0.85} />
        <rect x={x1} y={cy - ha - hb} width={bw} height={Math.max(0, hb)} fill={P.x} fillOpacity={0.85} />
        <rect x={x2} y={cy - Math.max(0, hs)} width={bw} height={Math.abs(hs)} fill={P.accent} fillOpacity={0.85} />
        <g fontFamily={FONT} fontSize={fs - 2} textAnchor="middle" pointerEvents="none">
          <text x={x1 + bw / 2} y={cy + 17} fill={P.muted}>
            sin α
          </text>
          <text x={x1 + bw / 2} y={cy + 33} fill={P.muted}>
            + sin β
          </text>
          <text x={x2 + bw / 2} y={cy + 17} fill={P.accent}>
            sin
          </text>
          <text x={x2 + bw / 2} y={cy + 33} fill={P.accent}>
            (α + β)
          </text>
        </g>
      </SvgPart>
      <SvgPart id="poziom-1">
        <line x1={cx - R} y1={cy - R} x2={sx + slW} y2={cy - R} stroke={ponad ? P.warn : P.dim} strokeWidth={1.6} strokeDasharray="6 5" />
        <Label x={sx + slW - 2} y={cy - R - 11} color={ponad ? P.warn : P.muted} size={fs - 2} anchor="end">
          poziom 1
        </Label>
      </SvgPart>
      <Panel x={12} y={H - panelH - 8} w={W - 24} rows={rows} fs={fs - 1} rowH={rowH} />
    </SvgStage>
  );
}
