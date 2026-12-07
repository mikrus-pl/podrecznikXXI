/**
 * Autobus: układ inercjalny i nieinercjalny (SVG, bez three.js). zespół: F2
 *
 * Ten sam ruch widziany z dwóch kamer – przełącznik na rysunku: „z chodnika” (układ inercjalny) albo
 * „z wnętrza” (układ nieinercjalny, przyspiesza razem z autobusem).
 *  - pokaz "plecak": ładunek na gładkiej podłodze. Autobus hamuje z 15 m/s (a < 0), rusza z miejsca (a > 0)
 *    albo jedzie równo 15 m/s (a = 0). Z chodnika: ładunek zachowuje swoją prędkość (I zasada), autobus zmienia
 *    swoją. Z wnętrza: ładunek rusza sam – opisujemy to siłą bezwładności F_b = −m·a.
 *    Położenia liczone ze wzorów ruchu: autobus x = v₀t + ½at², ładunek x = v₀t. Film zwolniony 1,5 raza;
 *    kończy się, gdy ładunek dojedzie do ściany (4 m od środka).
 *  - pokaz "balonik": zbliżenie kabiny z wahadełkiem pod sufitem i balonikiem z helem na nitce. Oba ustawiają się
 *    wzdłuż „skutecznego pionu” g − a: wahadełko zgodnie (do tyłu przy ruszaniu), balonik przeciwnie (do przodu),
 *    bo powietrze jest gęstsze od helu: zbiera się z tyłu, ciśnienie rośnie tam bardziej i wypór celuje w przód.
 *    Kąt z modelu: tg α = a / g. Kreski w kabinie to powierzchnie równego ciśnienia (prostopadłe do g − a).
 *    Umowność: kołysanie po zmianie przyspieszenia jest pominięte (pokazujemy położenie ustalone).
 *
 * Elementy (id → YAML `parts`): "autobus", "plecak", "wahadlo", "balonik", "powietrze", "sila-bezwladnosci",
 *   "przyspieszenie", "predkosc", "droga", "slady"
 * Klucze stanu (`controls` / `state` / `params`):
 *   widok – "chodnik" | "wnetrze" (domyślnie "chodnik"); przełącznik jest też na rysunku
 *   pokaz – "plecak" | "balonik" (domyślnie "plecak")
 *   a – przyspieszenie autobusu w m/s², −8…4; dodatnie = do przodu (rusza), ujemne = hamuje; domyślnie −8
 *   m – masa ładunku w kg (domyślnie 10)
 *   sily – czy rysować strzałki sił (domyślnie true)
 *   g – przyspieszenie ziemskie w kącie wahadełka, m/s² (domyślnie 9,81; np. 10, gdy lekcja liczy z g = 10 m/s²)
 *       – dopisał zespół F1b
 */
import { useId } from "react";
import { SvgPart, SvgStage, smooth, useScene, useSceneValue } from "../kit";
import { Btn, runLabel, useRun, type Pt } from "./dzialo-newtona-wspolne";
import { F, FONT, clamp, deg, fmt, useElementSize, viewWidth } from "./svg-wspolne";
import { Napisy, Wektor, Wybor, type Napis } from "./zakret-i-sila-dosrodkowa-wspolne";

const H = 470;
const G = 9.81;
/** długość wnętrza autobusu, m */
const L = 10;
/** droga ładunku od środka do ściany, m */
const D = 4;
/** prędkość autobusu przed hamowaniem, m/s (54 km/h, jak w lekcji) */
const V0 = 15;
/** film zwolniony tyle razy */
const ZWOLNIENIE = 1.5;
/** czas przebiegu w trybie „balonik”, s */
const T_BAL = 2.2;

const lb = (x: number, d = 1) => (Number.isInteger(x) ? String(x) : fmt(x, d));
const zeZnakiem = (x: number) => (x < 0 ? `−${lb(-x)}` : lb(x));

function Slupki({ X, yG, od, do: doX, etykiety }: { X: (xw: number) => number; yG: number; od: number; do: number; etykiety: boolean }) {
  const out = [];
  for (let k = Math.floor(od / 5); k <= Math.ceil(doX / 5); k++) {
    const x = X(k * 5);
    out.push(
      <g key={k}>
        <line x1={x} y1={yG} x2={x} y2={yG - 16} stroke={F.dim} strokeWidth={2} />
        <circle cx={x} cy={yG - 18} r={3} fill={F.dim} />
        {etykiety && k % 2 === 0 && (
          <text x={x} y={yG + 17} textAnchor="middle" fontSize={13} fill={F.dim} fontFamily={FONT}>
            {k * 5} m
          </text>
        )}
      </g>,
    );
  }
  return <>{out}</>;
}

/** Pudło autobusu w przekroju: tył z lewej, przód z prawej. Zwraca też poziom podłogi przez `yPodl`. */
function Pudlo({ x, yG, w, h }: { x: number; yG: number; w: number; h: number }) {
  const wr = clamp(h * 0.13, 6, 15);
  const yP = yG - wr * 1.25;
  return (
    <>
      <rect x={x} y={yP - h} width={w} height={h} rx={Math.min(14, h * 0.14)} fill="rgba(255,255,255,0.05)" stroke={F.metal} strokeWidth={2} />
      {/* szyba przednia */}
      <line x1={x + w - Math.min(16, w * 0.06)} y1={yP - h + 6} x2={x + w - Math.min(16, w * 0.06)} y2={yP - h * 0.45} stroke={F.cold} strokeWidth={2} opacity={0.7} />
      <circle cx={x + w * 0.2} cy={yG - wr} r={wr} fill="#15141f" stroke={F.metal} strokeWidth={2} />
      <circle cx={x + w * 0.8} cy={yG - wr} r={wr} fill="#15141f" stroke={F.metal} strokeWidth={2} />
    </>
  );
}
const podloga = (yG: number, h: number) => yG - clamp(h * 0.13, 6, 15) * 1.25;

export default function AutobusUkladNieinercjalny() {
  const scene = useScene();
  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const W = viewWidth(size, H, 380, 900);
  const motion = scene.motion > 0;
  const clipId = `autobus-${useId().replace(/[^a-zA-Z0-9]/g, "")}`;

  const wnetrze = String(useSceneValue("widok", "chodnik")) === "wnetrze";
  const balonik = String(useSceneValue("pokaz", "plecak")) === "balonik";
  const aIn = Number(useSceneValue("a", -8));
  const a = clamp(Number.isFinite(aIn) ? aIn : -8, -8, 4);
  const m = Math.max(0.1, Number(useSceneValue("m", 10)) || 10);
  const sily = !!useSceneValue("sily", true);
  const gIn = Number(useSceneValue("g", G));
  const g = Number.isFinite(gIn) && gIn > 0 ? gIn : G;

  const zn = Math.sign(a); // +1 rusza (a do przodu), −1 hamuje
  const Fb = m * Math.abs(a);

  // ── czas ──
  const tKon = balonik ? T_BAL : a === 0 ? 1.4 : Math.sqrt((2 * D) / Math.abs(a));
  const dur = balonik ? T_BAL : tKon * ZWOLNIENIE;
  const run = useRun(`${balonik}|${a}|${scene.step}`, dur, motion);
  const btn = runLabel(run, dur, a > 0 ? "ruszaj" : a < 0 ? "hamuj" : "jedź");
  const t = (run.t / dur) * tKon;
  const v0 = balonik ? (a < 0 ? -a * T_BAL : 0) : a > 0 ? 0 : V0;
  const xBus = v0 * t + 0.5 * a * t * t;
  const vBus = v0 + a * t;
  const xRel = balonik ? 0 : -0.5 * a * t * t; // ładunek względem autobusu
  const vRel = -a * t;
  const droga = v0 * tKon + 0.5 * a * tKon * tKon;

  const ustawWidok = (w: "chodnik" | "wnetrze") => scene.setValue("widok", w);
  const yG = 384;

  // ── napisy u góry ──
  const linie: Napis[] = [];
  if (balonik) {
    const alfa = deg(Math.atan(Math.abs(a) / g));
    linie.push(a === 0 ? { t: "a = 0: wahadełko i balonik stoją pionowo", c: F.muted } : { t: `tg α = a / g = ${lb(Math.abs(a))} / ${lb(g, 2)}  →  α ≈ ${fmt(alfa, 1)}°`, b: true });
    if (a !== 0) linie.push(wnetrze ? { t: "z wnętrza: siły rzeczywiste + F_b = 0 (spoczynek)", c: F.plus } : { t: "z chodnika: siły rzeczywiste dają wypadkową m·a", c: F.hot });
  } else {
    linie.push({ t: `t = ${fmt(t, 2)} s · autobus: v = ${fmt(Math.max(0, vBus), 1)} m/s, a = ${zeZnakiem(a)} m/s²`, c: F.muted });
    if (wnetrze) {
      linie.push({ t: `ładunek względem autobusu: v = ${fmt(Math.abs(vRel), 1)} m/s` });
      linie.push(a === 0 ? { t: "F_b = 0 – układ inercjalny, nic się nie rusza", c: F.mint } : { t: `F_b = m·a = ${lb(m)} · ${lb(Math.abs(a))} = ${lb(Fb)} N, ${a < 0 ? "do przodu" : "do tyłu"}`, c: F.plus, b: true });
    } else {
      linie.push({ t: `ładunek względem chodnika: v = ${fmt(v0, 1)} m/s` });
      linie.push({ t: "żadna siła pozioma na niego nie działa", c: F.mint });
    }
  }

  let rysunek;
  if (!balonik) {
    // ── ładunek na gładkiej podłodze ──
    const s = wnetrze ? (W - 150) / (L + 1) : (W - 24) / (L + Math.max(droga, 0) + 4);
    const X0 = wnetrze ? 75 + 0.5 * s : 12 + 2 * s;
    const camX = wnetrze ? xBus : 0;
    const X = (xw: number) => X0 + (xw - camX) * s;
    const h = clamp(3.4 * s, 70, 130);
    const bw = L * s;
    const xb = X(xBus);
    const yP = podloga(yG, h);
    const pw = clamp(0.8 * s, 16, 44);
    const xp = xb + (L / 2 + xRel) * s; // środek ładunku
    const pc: Pt = { x: xp, y: yP - pw / 2 };
    // ślady co ćwierć czasu: ładunek (równe odstępy na chodniku) i przód autobusu
    const sladyPl: number[] = [];
    const sladyBus: number[] = [];
    for (let i = 0; i <= 4; i++) {
      const ti = (tKon * i) / 4;
      if (ti > t + 1e-6) break;
      const xbI = v0 * ti + 0.5 * a * ti * ti;
      sladyPl.push(X(xbI + L / 2 - 0.5 * a * ti * ti));
      sladyBus.push(X(xbI + L));
    }
    const Lv = (v: number) => clamp((v / V0) * (wnetrze ? 90 : Math.min(90, 4.2 * s)), 0, 110);
    const od = camX - X0 / s - 5;
    rysunek = (
      <g clipPath={`url(#${clipId})`}>
        <SvgPart id="droga" anchor={[W - 30, yG - 34]}>
          <line x1={0} y1={yG} x2={W} y2={yG} stroke={F.dim} strokeWidth={2} />
          <Slupki X={X} yG={yG} od={od} do={od + W / s + 10} etykiety />
        </SvgPart>
        <SvgPart id="slady">
          {sladyPl.map((x, i) => (
            <circle key={`p${i}`} cx={x} cy={yG + 29} r={4} fill={F.accent} opacity={0.85} />
          ))}
          {sladyBus.map((x, i) => (
            <rect key={`b${i}`} x={x - 1.5} y={yG + 23} width={3} height={12} fill={F.metal} opacity={0.8} />
          ))}
        </SvgPart>
        <SvgPart id="autobus" anchor={[clamp(xb + bw * 0.86, 24, W - 24), yP - h + 24]}>
          <Pudlo x={xb} yG={yG} w={bw} h={h} />
        </SvgPart>
        {a !== 0 && (
          <SvgPart id="przyspieszenie">
            <Wektor from={{ x: xb + bw * 0.5 - zn * 4, y: yP - h - 16 }} to={{ x: xb + bw * 0.5 + zn * clamp(Math.abs(a) * 9, 26, 76), y: yP - h - 16 }} color={F.hot} label={wnetrze ? "a układu" : "a"} />
          </SvgPart>
        )}
        <SvgPart id="predkosc">
          {!wnetrze && vBus > 0.3 && <Wektor from={{ x: xb + bw * 0.12, y: yP - h - 38 }} to={{ x: xb + bw * 0.12 + Lv(vBus), y: yP - h - 38 }} color={F.minus} label="v autobusu" />}
          {!wnetrze && v0 > 0 && <Wektor from={{ x: pc.x, y: pc.y - pw * 0.5 - 12 }} to={{ x: pc.x + Lv(v0), y: pc.y - pw * 0.5 - 12 }} color={F.minus} label="v" />}
          {wnetrze && Math.abs(vRel) > 0.3 && <Wektor from={{ x: pc.x, y: pc.y - pw * 0.5 - 12 }} to={{ x: pc.x + Math.sign(vRel) * Lv(Math.abs(vRel)), y: pc.y - pw * 0.5 - 12 }} color={F.minus} label="v" />}
        </SvgPart>
        <SvgPart id="plecak" anchor={[clamp(pc.x, 24, W - 24), pc.y - pw - 34]}>
          <rect x={pc.x - pw / 2} y={pc.y - pw / 2} width={pw} height={pw * 0.86} rx={pw * 0.2} fill={F.accent} />
          <circle cx={pc.x - pw * 0.28} cy={yP - pw * 0.08} r={pw * 0.1} fill={F.ink} stroke={F.accent} strokeWidth={1.5} />
          <circle cx={pc.x + pw * 0.28} cy={yP - pw * 0.08} r={pw * 0.1} fill={F.ink} stroke={F.accent} strokeWidth={1.5} />
        </SvgPart>
        {wnetrze && sily && a !== 0 && (
          <SvgPart id="sila-bezwladnosci">
            <Wektor from={{ x: pc.x - zn * pw * 0.5, y: pc.y }} to={{ x: pc.x - zn * (pw * 0.5 + clamp(Math.abs(a) * 7, 24, 56)), y: pc.y }} color={F.plus} label="F_b" width={4.5} />
          </SvgPart>
        )}
      </g>
    );
  } else {
    // ── zbliżenie kabiny: wahadełko i balonik ──
    const cw = Math.min(W - 32, 560);
    const x0 = (W - cw) / 2;
    const yS = 166; // sufit
    const yP = 352; // podłoga
    const alfa = Math.atan(Math.abs(a) / g) * (motion ? smooth(clamp(run.t / 0.9, 0, 1)) : 1);
    // „skuteczny pion” g − a (x w przód = w prawo, y w dół ekranu)
    const gx = -zn * Math.sin(alfa);
    const gy = Math.cos(alfa);
    const piv: Pt = { x: x0 + cw * 0.27, y: yS };
    const Lw = 84;
    const bob: Pt = { x: piv.x + gx * Lw, y: piv.y + gy * Lw };
    const zacz: Pt = { x: x0 + cw * 0.62, y: yP };
    const Ln = 92;
    const bal: Pt = { x: zacz.x - gx * (Ln + 24), y: zacz.y - gy * (Ln + 24) };
    const wez: Pt = { x: zacz.x - gx * Ln, y: zacz.y - gy * Ln };
    const tg = Math.tan(alfa);
    // powierzchnie równego ciśnienia: prostopadłe do (gx, gy); gęściej rysowane ku „skutecznemu dołowi”
    const izobary = [];
    for (let i = 0; i < 8; i++) {
      const c = { x: x0 + cw / 2 + gx * (i - 3.5) * 30, y: (yS + yP) / 2 + gy * (i - 3.5) * 30 };
      izobary.push(<line key={i} x1={c.x - gy * cw} y1={c.y + gx * cw} x2={c.x + gy * cw} y2={c.y - gx * cw} stroke={F.cold} strokeWidth={1.2} opacity={0.1 + i * 0.045} />);
    }
    // mapka na dole: autobus na drodze
    const sM = (W - 60) / (Math.abs(droga) + 9);
    const camX = wnetrze ? xBus : 0;
    const XM0 = wnetrze ? 30 + (W - 60) * 0.35 : 30 + 1.5 * sM;
    const XM = (xw: number) => XM0 + (xw - camX) * sM;
    const yM = 400;
    const Fk = 46; // długość strzałki ciężaru wahadełka, px
    rysunek = (
      <>
        <SvgPart id="autobus" anchor={[x0 + cw - 26, yS + 26]}>
          <rect x={x0} y={yS} width={cw} height={yP - yS} rx={14} fill="rgba(255,255,255,0.035)" stroke={F.metal} strokeWidth={2} />
          <text x={x0 + cw - 12} y={yP + 17} textAnchor="end" fontSize={13.5} fill={F.muted} fontFamily={FONT}>
            przód →
          </text>
          <text x={x0 + 12} y={yP + 17} fontSize={13.5} fill={F.muted} fontFamily={FONT}>
            tył
          </text>
        </SvgPart>
        <SvgPart id="powietrze" anchor={[x0 + 30, yP - 30]}>
          <g clipPath={`url(#${clipId})`}>{izobary}</g>
          {a !== 0 && alfa > 0.02 && (
            <>
              <text x={zn > 0 ? x0 + 12 : x0 + cw - 12} y={yP - 12} textAnchor={zn > 0 ? "start" : "end"} fontSize={13.5} fontWeight={600} fill={F.cold} fontFamily={FONT}>
                ciśnienie wyższe
              </text>
              <text x={zn > 0 ? x0 + cw - 12 : x0 + 12} y={yS + 70} textAnchor={zn > 0 ? "end" : "start"} fontSize={13.5} fill={F.cold} opacity={0.75} fontFamily={FONT}>
                niższe
              </text>
            </>
          )}
        </SvgPart>
        {a !== 0 && (
          <SvgPart id="przyspieszenie">
            <Wektor from={{ x: x0 + cw / 2 - zn * 30, y: yS - 22 }} to={{ x: x0 + cw / 2 + zn * clamp(Math.abs(a) * 9, 26, 76), y: yS - 22 }} color={F.hot} label={wnetrze ? "a układu" : "a"} />
          </SvgPart>
        )}
        <SvgPart id="wahadlo" anchor={[piv.x - 30, yS + 30]}>
          <line x1={piv.x} y1={piv.y} x2={bob.x} y2={bob.y} stroke={F.metal} strokeWidth={2} />
          <line x1={piv.x} y1={piv.y} x2={piv.x} y2={piv.y + Lw + 18} stroke={F.dim} strokeWidth={1.2} strokeDasharray="4 5" />
          {sily && (
            <>
              <Wektor from={bob} to={{ x: bob.x, y: bob.y + Fk }} color={F.metal} label="ciężar" size={13.5} />
              <Wektor from={bob} to={{ x: bob.x - (gx * Fk) / Math.max(0.2, gy), y: bob.y - Fk }} color={F.light} label="naciąg" size={13.5} dy={-4} />
            </>
          )}
          <circle cx={bob.x} cy={bob.y} r={11} fill={F.accent} />
        </SvgPart>
        <SvgPart id="balonik" anchor={[zacz.x + 34, yP - 30]}>
          <line x1={zacz.x} y1={zacz.y} x2={wez.x} y2={wez.y} stroke={F.metal} strokeWidth={1.6} />
          <line x1={zacz.x} y1={zacz.y} x2={zacz.x} y2={zacz.y - Ln - 50} stroke={F.dim} strokeWidth={1.2} strokeDasharray="4 5" />
          <ellipse cx={bal.x} cy={bal.y} rx={22} ry={26} fill={F.violet} opacity={0.9} transform={`rotate(${(-zn * deg(alfa)).toFixed(1)} ${bal.x.toFixed(1)} ${bal.y.toFixed(1)})`} />
          <text x={bal.x} y={bal.y + 5} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={F.ink} fontFamily={FONT}>
            He
          </text>
          {sily && <Wektor from={{ x: bal.x - gx * 26, y: bal.y - gy * 26 }} to={{ x: bal.x - gx * 26 + (gx * -34) / Math.max(0.2, gy), y: bal.y - gy * 26 - 34 }} color={F.cold} label="wypór" size={13.5} />}
        </SvgPart>
        {wnetrze && sily && a !== 0 && alfa > 0.02 && (
          <SvgPart id="sila-bezwladnosci">
            <Wektor from={bob} to={{ x: bob.x - zn * Math.max(12, Fk * tg), y: bob.y }} color={F.plus} label="F_b" size={14} />
          </SvgPart>
        )}
        {!wnetrze && sily && a !== 0 && alfa > 0.02 && (
          // z chodnika: wypadkowa ciężaru i naciągu = m·a, zwrócona jak przyspieszenie
          <Wektor from={{ x: bob.x, y: bob.y + 18 }} to={{ x: bob.x + zn * Math.max(12, Fk * tg), y: bob.y + 18 }} color={F.hot} label="m·a" size={14} />
        )}
        <SvgPart id="droga">
          <line x1={16} y1={yM + 12} x2={W - 16} y2={yM + 12} stroke={F.dim} strokeWidth={2} />
          <g clipPath={`url(#${clipId}m)`}>
            <Slupki X={XM} yG={yM + 12} od={camX - 60} do={camX + 80} etykiety={false} />
          </g>
          <rect x={XM(xBus)} y={yM - 6} width={Math.max(26, 4.5 * sM)} height={15} rx={4} fill={F.metal} />
        </SvgPart>
      </>
    );
  }

  const sw = Math.min(300, W - 32);
  return (
    <SvgStage ref={svgRef} viewBox={`0 0 ${W} ${H}`}>
      <defs>
        <clipPath id={clipId}>{balonik ? <rect x={(W - Math.min(W - 32, 560)) / 2 + 2} y={168} width={Math.min(W - 32, 560) - 4} height={182} rx={12} /> : <rect x={0} y={130} width={W} height={H - 130} />}</clipPath>
        <clipPath id={`${clipId}m`}>
          <rect x={16} y={376} width={W - 32} height={46} />
        </clipPath>
      </defs>
      <Wybor
        x={16}
        y={10}
        w={sw}
        label="Skąd patrzysz"
        value={wnetrze ? "wnetrze" : "chodnik"}
        on={ustawWidok}
        options={[
          { v: "chodnik", label: "z chodnika" },
          { v: "wnetrze", label: "z wnętrza" },
        ]}
      />
      <Napisy x={16} y={74} lines={linie} size={W < 520 ? 14 : 15.5} gap={21} />
      {rysunek}
      <Btn x={16} y={H - 44} w={128} label={btn.label} icon={btn.icon} on={run.toggle} />
      <text x={W - 16} y={H - 18} textAnchor="end" fontSize={13.5} fill={F.dim} fontFamily={FONT}>
        {wnetrze ? "kamera jedzie z autobusem" : balonik ? "zbliżenie kabiny; droga – na pasku" : "kamera stoi na chodniku"}
      </text>
    </SvgStage>
  );
}
