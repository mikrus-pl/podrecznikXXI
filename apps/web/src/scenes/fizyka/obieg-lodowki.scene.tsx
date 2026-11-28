/**
 * Obieg czynnika chłodniczego (SVG) – lekcja t-iii-5: parownik → sprężarka → skraplacz → zawór rozprężny.
 * Kropki to porcje czynnika: pełne = ciecz, puste kółka = gaz; barwa zimna od zaworu do sprężarki, ciepła od sprężarki
 * do zaworu. W parowniku ciecz stopniowo paruje (pobiera ciepło Q_zimne), w skraplaczu gaz się skrapla (oddaje
 * Q_ciepłe). Grubość strzałek ∝ ilości energii, bilans: Q_zimne + W = Q_ciepłe.
 *
 * Tryby (`tryb`):
 *   "lodowka" – lodówka zamknięta: wnętrze +4 °C, kuchnia +22 °C, czynnik wrze w −20 °C, po sprężeniu +50 °C (liczby
 *               z lekcji). Przykładowe energie na godzinę pracy sprężarki 100 W: W = 360 kJ, przy współczynniku
 *               chłodzenia 2: Q_zimne = 720 kJ, Q_ciepłe = 1080 kJ.
 *   "otwarta" – te same liczby, ale Q_zimne pochodzi z powietrza kuchni: kuchnia netto zyskuje +W = +360 kJ/h.
 *   "pompa"   – pompa ciepła zimą: parownik na zewnątrz (suwak tZew, −20…+15 °C), skraplacz w domu (woda w podłogówce
 *               35 °C). Model: COP = 0,5 · T_s / (T_s − T_p), T_s = 40 °C (skraplacz), T_p = tZew − 8 °C (parownik),
 *               temperatury w kelwinach. Wynik: ok. 2,3 przy −20 °C, 3,3 przy 0 °C, 3,8 przy +7 °C. Na 1 kWh prądu:
 *               Q_ciepłe = COP kWh, Q_zimne = COP − 1 kWh.
 *
 * Elementy (id → YAML `parts`): "parownik", "sprezarka", "skraplacz", "zawor", "czynnik", "q-zimne", "q-cieple",
 *   "praca", "bilans".
 * Stan (`params` / `state` / `controls`): tryb, tZew (°C), odtwarzaj (obieg krąży bez przerwy; bez tego rusza tylko
 *   na kilka sekund po zmianie stanu).
 */
import { useMemo } from "react";
import { SvgPart, SvgStage, seeded, useScene, useSceneValue } from "../kit";
import { F, FONT, clamp, useElementSize, viewWidth } from "./svg-wspolne";
import { ArrowLine, fm, useAnimTime, useBurst } from "./krzywa-grzania-wspolne";

const H = 460;
const N = 34;

function copPompy(tZew: number) {
  const Ts = 40 + 273.15;
  const Tp = tZew - 8 + 273.15;
  return (0.5 * Ts) / (Ts - Tp);
}

export default function ObiegLodowki() {
  const scene = useScene();
  const tryb = String(useSceneValue("tryb", "lodowka"));
  const tZew = clamp(Number(useSceneValue("tZew", 0)), -20, 15);
  const play = !!useSceneValue("odtwarzaj", false);
  const burst = useBurst(`${tryb}|${tZew}|${scene.step}`, 6, scene.motion > 0);
  const t = useAnimTime((play || burst) && scene.motion > 0);
  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const W = viewWidth(size, H, 460, 880);
  const narrow = W < 680;
  const fs = narrow ? 16 : 15;
  const fsS = narrow ? 15 : 13.5;
  const pompa = tryb === "pompa";
  const otwarta = tryb === "otwarta";

  /* energie (jednostka = W) */
  const cop = copPompy(tZew);
  const qz = pompa ? cop - 1 : 2;
  const qc = qz + 1;
  const unitTxt = (u: number) => (pompa ? `${fm(u, 1)} kWh` : `${fm(u * 360, 0)} kJ`);

  /* geometria pętli */
  const xm = Math.round(W / 2);
  const xL = Math.round(W * (narrow ? 0.25 : 0.27));
  const xR = W - xL;
  const yTop = 98;
  const yBot = 282;
  const xS = Math.round(xm + (xR - xm) * 0.42);
  const pts: [number, number][] = [
    [xm, yTop],
    [xL, yTop],
    [xL, yBot],
    [xS, yBot],
    [xR, yBot],
    [xR, yTop],
    [xm, yTop],
  ];
  const lens = pts.slice(1).map((p, i) => Math.hypot(p[0] - pts[i]![0], p[1] - pts[i]![1]));
  const total = lens.reduce((a, b) => a + b, 0);
  const cum = [0];
  lens.forEach((l) => cum.push(cum[cum.length - 1]! + l));
  const at = (u: number): [number, number] => {
    const d = (((u % 1) + 1) % 1) * total;
    let k = 0;
    while (k < lens.length - 1 && cum[k + 1]! < d) k++;
    const f = (d - cum[k]!) / lens[k]!;
    const a = pts[k]!;
    const b = pts[k + 1]!;
    return [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f];
  };
  const pad = 22;
  const uP0 = (cum[1]! + pad) / total; // parownik: lewy bok
  const uP1 = (cum[2]! - pad) / total;
  const uS = cum[3]! / total; // sprężarka
  const uK0 = (cum[4]! + pad) / total; // skraplacz: prawy bok
  const uK1 = (cum[5]! - pad) / total;
  const hashes = useMemo(() => {
    const r = seeded(21);
    return Array.from({ length: N }, () => r());
  }, []);

  const dots = hashes.map((h, i) => {
    const u = (((i / N + t * 0.055) % 1) + 1) % 1;
    let gas: boolean;
    if (u < uP0) gas = false;
    else if (u < uP1) gas = h < (u - uP0) / (uP1 - uP0);
    else if (u < uK0) gas = true;
    else if (u < uK1) gas = h >= (u - uK0) / (uK1 - uK0);
    else gas = false;
    const cold = u < uS;
    const [x, y] = at(u);
    return { x, y, gas, cold };
  });

  const coil = (x: number, y0: number, y1: number, side: number) => {
    const n = 8;
    let d = `M${x},${y0}`;
    for (let k = 0; k < n; k++) {
      const ya = y0 + ((y1 - y0) * (k + 0.5)) / n;
      const yb = y0 + ((y1 - y0) * (k + 1)) / n;
      d += ` L${x + side * 16},${ya} L${x},${yb}`;
    }
    return d;
  };

  const tParownik = pompa ? tZew - 8 : -20;
  const tSkraplacz = pompa ? 40 : 50;
  const leftName = pompa ? "na zewnątrz" : otwarta ? "wnętrze lodówki" : "wnętrze lodówki";
  const leftTemp = pompa ? `powietrze ${fm(tZew, 0)} °C` : otwarta ? "drzwi otwarte – to już kuchnia" : "+4 °C";
  const rightName = pompa ? "dom" : "kuchnia";
  const rightTemp = pompa ? "21 °C, podłogówka 35 °C" : otwarta ? "22 °C i rośnie" : "+22 °C";
  const yMid = (yTop + yBot) / 2;
  const k = narrow ? 6.5 : 7.5; // px grubości strzałki na jednostkę energii
  const bilY = 372;
  const bu = (W - 32 - (narrow ? 150 : 230)) / 5.2;

  return (
    <SvgStage ref={svgRef} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Obieg czynnika – ${tryb}`}>
      <g fontFamily={FONT}>
        {/* strefy */}
        <rect x={6} y={6} width={xm - 10} height={yBot + 46} rx={12} fill={otwarta ? F.hot : F.cold} fillOpacity={otwarta ? 0.04 : 0.07} />
        <rect x={xm + 4} y={6} width={W - xm - 10} height={yBot + 46} rx={12} fill={F.hot} fillOpacity={0.05} />
        {otwarta ? (
          <g pointerEvents="none">
            <line x1={xm} y1={10} x2={xm} y2={yTop - 22} stroke={F.text} strokeOpacity={0.35} strokeWidth={3} />
            <line x1={xm} y1={yBot + 26} x2={xm} y2={yBot + 48} stroke={F.text} strokeOpacity={0.35} strokeWidth={3} />
          </g>
        ) : (
          <line x1={xm} y1={10} x2={xm} y2={yBot + 48} stroke={F.text} strokeOpacity={0.3} strokeWidth={3} pointerEvents="none" />
        )}
        <g pointerEvents="none">
          <text x={(6 + xm) / 2} y={30} textAnchor="middle" fontSize={fs} fontWeight={600} fill={otwarta ? F.text : F.cold}>
            {leftName}
          </text>
          <text x={(6 + xm) / 2} y={52} textAnchor="middle" fontSize={fsS} fill={F.muted}>
            {leftTemp}
          </text>
          <text x={(xm + W) / 2} y={30} textAnchor="middle" fontSize={fs} fontWeight={600} fill={F.hot}>
            {rightName}
          </text>
          <text x={(xm + W) / 2} y={52} textAnchor="middle" fontSize={fsS} fill={F.muted}>
            {rightTemp}
          </text>
        </g>

        {/* rury */}
        <path d={`M${pts.map((p) => p.join(",")).join(" L")}`} fill="none" stroke={F.text} strokeOpacity={0.13} strokeWidth={14} strokeLinejoin="round" pointerEvents="none" />

        <SvgPart id="parownik" anchor={[xL + 34, yTop + 40]}>
          <path d={coil(xL, yTop + pad, yBot - pad, -1)} fill="none" stroke={F.cold} strokeWidth={3} strokeLinejoin="round" />
          <text x={xL + 14} y={yMid - 6} fontSize={fs} fontWeight={600} fill={F.cold}>
            parownik
          </text>
          <text x={xL + 14} y={yMid + 16} fontSize={fsS} fill={F.muted}>
            {narrow ? `${fm(tParownik, 0)} °C` : `wrze w ${fm(tParownik, 0)} °C`}
          </text>
        </SvgPart>
        <SvgPart id="skraplacz" anchor={[xR - 34, yTop + 40]}>
          <path d={coil(xR, yTop + pad, yBot - pad, 1)} fill="none" stroke={F.hot} strokeWidth={3} strokeLinejoin="round" />
          <text x={xR - 14} y={yMid - 6} textAnchor="end" fontSize={fs} fontWeight={600} fill={F.hot}>
            skraplacz
          </text>
          <text x={xR - 14} y={yMid + 16} textAnchor="end" fontSize={fsS} fill={F.muted}>
            {`ok. ${pompa ? "" : "+"}${fm(tSkraplacz, 0)} °C`}
          </text>
        </SvgPart>
        <SvgPart id="sprezarka" anchor={[xS + 30, yBot - 30]}>
          <circle cx={xS} cy={yBot} r={20} fill={F.ink} stroke={F.accent} strokeWidth={3} />
          <path d={`M${xS - 9},${yBot + 9} L${xS + 9},${yBot} L${xS - 9},${yBot - 9}`} fill="none" stroke={F.accent} strokeWidth={2.5} pointerEvents="none" />
          <text x={xS} y={yBot - 30} textAnchor="middle" fontSize={fsS} fontWeight={600} fill={F.text} pointerEvents="none">
            sprężarka
          </text>
        </SvgPart>
        <SvgPart id="zawor" anchor={[xm + 30, yTop + 24]}>
          <path d={`M${xm - 14},${yTop - 9} L${xm},${yTop - 2} L${xm + 14},${yTop - 9} Z M${xm - 14},${yTop + 9} L${xm},${yTop + 2} L${xm + 14},${yTop + 9} Z`} fill={F.metal} />
          <text x={xm} y={yTop - 18} textAnchor="middle" fontSize={fsS} fontWeight={600} fill={F.text} pointerEvents="none">
            zawór rozprężny
          </text>
        </SvgPart>

        <SvgPart id="czynnik" anchor={[(xL + xm) / 2, yBot + 24]}>
          <g pointerEvents="none">
            {dots.map((d, i) =>
              d.gas ? (
                <circle key={i} cx={d.x} cy={d.y} r={4.2} fill={F.ink} stroke={d.cold ? F.cold : F.hot} strokeWidth={2} />
              ) : (
                <circle key={i} cx={d.x} cy={d.y} r={5.4} fill={d.cold ? F.cold : F.hot} />
              ),
            )}
            <text x={(xL + xm) / 2} y={yBot + 30} textAnchor="middle" fontSize={fsS} fill={F.cold}>
              niskie ciśnienie
            </text>
            <text x={(xm + xR) / 2} y={yTop + 30} textAnchor="middle" fontSize={fsS} fill={F.hot}>
              wysokie
            </text>
            <text x={(xm + xR) / 2} y={yTop + 48} textAnchor="middle" fontSize={fsS} fill={F.hot}>
              ciśnienie
            </text>
          </g>
        </SvgPart>

        {/* strumienie energii */}
        <SvgPart id="q-zimne" anchor={[22, yMid - 42]}>
          <ArrowLine x1={14} y1={yMid + 40} x2={xL - 20} y2={yMid + 40} w={qz * k} color={F.cold} opacity={0.75} />
          <text x={14} y={yMid + 40 - (qz * k) / 2 - 10} fontSize={fsS} fontWeight={600} fill={F.cold} pointerEvents="none">
            Q zimne
          </text>
        </SvgPart>
        <SvgPart id="q-cieple" anchor={[W - 22, yMid - 42]}>
          <ArrowLine x1={xR + 20} y1={yMid + 40} x2={W - 14} y2={yMid + 40} w={qc * k} color={F.hot} opacity={0.75} />
          <text x={W - 14} y={yMid + 40 - (qc * k) / 2 - 10} textAnchor="end" fontSize={fsS} fontWeight={600} fill={F.hot} pointerEvents="none">
            Q ciepłe
          </text>
        </SvgPart>
        <SvgPart id="praca" anchor={[xS + 40, yBot + 54]}>
          <ArrowLine x1={xS} y1={yBot + 72} x2={xS} y2={yBot + 22} w={k} color={F.accent} opacity={0.9} />
          <text x={xS + 14} y={yBot + 64} fontSize={fsS} fontWeight={600} fill={F.accent} pointerEvents="none">
            W (prąd)
          </text>
        </SvgPart>

        {/* bilans */}
        <SvgPart id="bilans" anchor={[W - 26, bilY + 14]}>
          <g pointerEvents="none">
            <text x={16} y={bilY} fontSize={fs} fontWeight={700} fill={F.text}>
              {pompa ? `COP = ${fm(cop, 1)}` : otwarta ? "kuchnia: −Q zimne + Q ciepłe = +W" : "Q zimne + W = Q ciepłe"}
              <tspan fontWeight={400} fill={F.muted} fontSize={fsS}>
                {pompa ? (narrow ? "  na 1 kWh prądu" : `   na 1 kWh prądu (grzejnik elektryczny dałby 1 kWh ciepła)`) : narrow ? "  na 1 h" : "   na godzinę pracy sprężarki 100 W"}
              </tspan>
            </text>
            <rect x={16} y={bilY + 14} width={qz * bu} height={18} rx={4} fill={F.cold} fillOpacity={0.85} />
            <rect x={16 + qz * bu + 2} y={bilY + 14} width={bu - 2} height={18} rx={4} fill={F.accent} />
            <text x={16 + qc * bu + 10} y={bilY + 28} fontSize={fsS} fill={F.text}>
              {`${unitTxt(qz)} + ${unitTxt(1)}`}
            </text>
            <rect x={16} y={bilY + 40} width={qc * bu} height={18} rx={4} fill={F.hot} fillOpacity={0.9} />
            <text x={16 + qc * bu + 10} y={bilY + 54} fontSize={fsS} fill={F.text}>
              {`= ${unitTxt(qc)}`}
            </text>
            <text x={16} y={bilY + 80} fontSize={fsS} fill={otwarta ? F.hot : F.muted} fontWeight={otwarta ? 600 : 400}>
              {otwarta
                ? narrow
                  ? `kuchnia netto +${unitTxt(1)} na godzinę – cieplej!`
                  : `kuchnia zyskuje netto +${unitTxt(1)} na godzinę – pokój się ogrzewa`
                : pompa
                  ? `${fm(qz, 1)} kWh przepompowane z powietrza na zewnątrz`
                  : narrow
                    ? "z wnętrza lodówki + prąd → do kuchni"
                    : "ciepło z wnętrza lodówki + praca sprężarki → całe do kuchni"}
            </text>
          </g>
        </SvgPart>
      </g>
    </SvgStage>
  );
}
