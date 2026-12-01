/**
 * Względność ruchu: tor i droga zależą od tego, względem czego patrzymy (SVG, bez three.js). zespół: f7
 * Fizyka kl. VII SP, lekcja „Ruch jest względny: układ odniesienia, tor i droga”.
 *
 * Ten sam ruch widziany z dwóch kamer – przełącznik na rysunku (i w `controls`): kamera stoi na ziemi albo jedzie
 * razem z pojazdem. Wszystkie położenia są liczone ze wzorów ruchu, nie wpisane na sztywno.
 *
 * Tryby (`tryb`):
 *   "statek" – statek Galileusza: statek płynie równo z prędkością `v` (domyślnie 5 m/s), żeglarz stoi na platformie
 *              na szczycie masztu (10 m nad pokładem) i w chwili t = 0 upuszcza kamień. Opór powietrza pomijamy,
 *              g = 10 m/s², więc kamień spada 10 m w czasie √2 ≈ 1,41 s i ląduje u stóp masztu.
 *              Względem statku tor kamienia to odcinek pionowy (droga 10 m), względem brzegu – łuk (przy 5 m/s
 *              droga ≈ 12,8 m, bo kamień przesuwa się też w bok o ≈ 7,1 m). Żeglarz względem statku spoczywa,
 *              względem brzegu płynie (droga v · t). Obserwator na pomoście: względem statku „płynie” do tyłu.
 *   "kolo"   – rower jedzie równo 3 m/s, kamyk w bieżniku opony przedniego koła (promień 0,35 m; id części: "wentyl") startuje przy jezdni.
 *              Jeden obrót koła: względem roweru wentyl zatacza okrąg (droga 2πr ≈ 2,20 m), względem jezdni –
 *              łuk cykloidy (droga 8r = 2,80 m), a oś koła przesuwa się po prostej o 2,20 m.
 * Film jest zwolniony (statek 2,5 raza, rower 5 razy) – napis w rogu.
 *
 * Elementy (id → YAML `parts`):
 *   statek: "statek", "zeglarz", "kamien", "tor", "obserwator", "boje", "liczby"
 *   kolo:   "rower", "wentyl", "tor", "jezdnia", "liczby"
 * Stan (`params` / `state` / `controls`):
 *   tryb ("statek" | "kolo"), widok ("ziemia" | "pojazd" – kamera na brzegu/jezdni albo w pojeździe),
 *   v (5) – prędkość statku względem brzegu w m/s, 0–8 (tylko tryb „statek”).
 * Przycisk w scenie: „płyń” / „jedź” (w trakcie – pauza, po pauzie – dalej).
 */
import { useId, type ReactNode } from "react";
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { Btn, runLabel, useRun, type Pt } from "./dzialo-newtona-wspolne";
import { F, FONT, clamp, fmt, useElementSize, viewWidth } from "./svg-wspolne";
import { Napisy, Wybor, type Napis } from "./zakret-i-sila-dosrodkowa-wspolne";

const H = 440;
const G = 10;

// ── statek ──
const L_STATEK = 16; // długość kadłuba, m
const POKLAD = 2; // pokład nad wodą, m
const MASZT_X = 8; // maszt od rufy, m
const MASZT_H = 10; // ręka żeglarza (start kamienia) nad pokładem, m
const DX_KAMIEN = 1.2; // kamień spada z brzegu platformy, 1,2 m od masztu (tor nie zlewa się z masztem)
const T_SPADKU = Math.sqrt((2 * MASZT_H) / G); // ≈ 1,414 s
const ZWOLN_STATEK = 2.5;
const POMOST = [-7, -1.2] as const; // pomost na brzegu, m (układ brzegu)
const OBS_X = -3; // obserwator na pomoście

// ── rower ──
const R = 0.35; // promień koła, m
const ROZSTAW = 1.05; // odległość osi kół, m
const V_ROWER = 3; // m/s
const T_ROWER = (2 * Math.PI * R) / V_ROWER; // jeden obrót ≈ 0,733 s
const ZWOLN_ROWER = 5;
const XR0 = 0.1; // oś tylnego koła na starcie, m

const pts = (a: Pt[]) => a.map((p, i) => `${i ? "L" : "M"}${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(" ");

/** Prosta postać: głowa i tułów; (x, y) = stopy. */
function Postac({ x, y, h, color }: { x: number; y: number; h: number; color: string }) {
  const g = h * 0.17;
  return (
    <g>
      <line x1={x} y1={y} x2={x} y2={y - h + 2 * g} stroke={color} strokeWidth={Math.max(3, h * 0.16)} strokeLinecap="round" />
      <circle cx={x} cy={y - h + g} r={g} fill={color} />
    </g>
  );
}

export default function WzglednoscRuchu() {
  const scene = useScene();
  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const W = viewWidth(size, H, 380, 900);
  const motion = scene.motion > 0;
  const clipId = `wzgl-${useId().replace(/[^a-zA-Z0-9]/g, "")}`;

  const kolo = String(useSceneValue("tryb", "statek")) === "kolo";
  const pojazd = String(useSceneValue("widok", "ziemia")) === "pojazd";
  const vIn = Number(useSceneValue("v", 5));
  const vStatek = clamp(Number.isFinite(vIn) ? vIn : 5, 0, 8);

  const tEnd = kolo ? T_ROWER : T_SPADKU;
  const dur = tEnd * (kolo ? ZWOLN_ROWER : ZWOLN_STATEK);
  const run = useRun(`${kolo}|${vStatek}|${scene.step}`, dur, motion);
  const btn = runLabel(run, dur, kolo ? "jedź" : "płyń");
  const t = (run.t / dur) * tEnd;

  const narrow = W < 560;
  const fs = narrow ? 16 : 15.5;
  const yWyb = 10;
  const yNap = 78;
  const ustawWidok = (w: "ziemia" | "pojazd") => scene.setValue("widok", w);

  let rysunek: ReactNode;
  let linie: Napis[];
  let kamera: string;

  if (!kolo) {
    // ───────────── statek Galileusza ─────────────
    const v = vStatek;
    const xMax = L_STATEK + v * T_SPADKU + 1.5;
    const zakres = xMax - POMOST[0] + 1;
    const yW = 352; // poziom wody na ekranie
    const s = Math.min((W - 24) / zakres, 15);
    const X0 = (W - zakres * s) / 2 + (1 - POMOST[0]) * s;
    const camX = pojazd ? v * t : 0;
    const P = (x: number, y: number): Pt => ({ x: X0 + (x - camX) * s, y: yW - y * s });
    const xs = v * t; // rufa statku względem brzegu

    // kamień (układ brzegu): w poziomie płynie ze statkiem, w pionie spada
    const yTop = POKLAD + MASZT_H;
    const kam = (tau: number) => ({ x: v * tau + MASZT_X + DX_KAMIEN, y: yTop - (G * tau * tau) / 2 });
    // tor kamienia w wybranym układzie
    const N = 48;
    const torK: Pt[] = [];
    for (let i = 0; i <= N; i++) {
      const tau = (t * i) / N;
      const k = kam(tau);
      torK.push(pojazd ? P(k.x - v * tau + camX, k.y) : P(k.x, k.y));
    }
    // drogi (od chwili upuszczenia)
    let dK = 0;
    if (pojazd) dK = (G * t * t) / 2;
    else {
      const M = 200;
      for (let i = 0; i < M; i++) {
        const tm = (t * (i + 0.5)) / M;
        dK += Math.hypot(v, G * tm) * (t / M);
      }
    }
    const dZ = pojazd ? 0 : v * t;
    const dO = pojazd ? v * t : 0;

    const K = P(kam(t).x, kam(t).y);
    const rufa = P(xs, 0);
    const dziob = P(xs + L_STATEK, 0);
    const pokl = (x: number) => P(xs + x, POKLAD);
    const masztDol = pokl(MASZT_X);
    const masztGora = P(xs + MASZT_X, yTop + 0.5);
    const yPl = yTop - 0.9; // platforma na maszcie
    const kad = [P(xs - 0.4, POKLAD), P(xs + L_STATEK + 1.2, POKLAD + 0.3), P(xs + L_STATEK - 1.2, -1.1), P(xs + 1.2, -1.1)];
    const zeglarzStopy = P(xs + MASZT_X + 0.5, yPl);
    const ramie = P(xs + MASZT_X + 0.5, yPl + 1.2);
    const dlon = P(xs + MASZT_X + DX_KAMIEN, yTop + 0.1);
    const hPost = 1.7 * s;
    // ślad żeglarza (głowa) w układzie brzegu i ślad obserwatora w układzie statku
    const torZ = !pojazd && t > 0 ? [P(MASZT_X + 0.5, yPl + 1.45), P(xs + MASZT_X + 0.5, yPl + 1.45)] : null;
    const torO = pojazd && t > 0 ? [P(OBS_X + camX, POKLAD + 1.45), P(OBS_X, POKLAD + 1.45)] : null;

    // boje co 5 m, liczby co 10 m (układ brzegu)
    const boje: ReactNode[] = [];
    for (let x = -5; x <= 60; x += 5) {
      const b = P(x, 0);
      if (b.x < -20 || b.x > W + 20) continue;
      boje.push(
        <g key={x}>
          <circle cx={b.x} cy={b.y + 2} r={Math.max(3, 0.32 * s)} fill={F.metal} opacity={0.7} />
          {x % 10 === 0 && (
            <text x={b.x} y={yW + 27} textAnchor="middle" fontSize={14} fill={F.dim} fontFamily={FONT}>
              {x} m
            </text>
          )}
        </g>,
      );
    }
    const pom0 = P(POMOST[0], POKLAD);
    const pom1 = P(POMOST[1], POKLAD);
    const obs = P(OBS_X, POKLAD);

    rysunek = (
      <g clipPath={`url(#${clipId})`}>
        {/* woda */}
        <rect x={0} y={yW} width={W} height={40} fill={F.minus} opacity={0.13} />
        <line x1={0} y1={yW} x2={W} y2={yW} stroke={F.minus} strokeWidth={1.6} opacity={0.6} />
        <SvgPart id="boje" anchor={[clamp(P(10, 0).x, 24, W - 24), yW + 26]}>
          {boje}
        </SvgPart>
        {/* pomost z obserwatorem */}
        <SvgPart id="obserwator" anchor={[clamp(obs.x, 24, W - 24), obs.y - hPost - 26]}>
          <rect x={pom0.x} y={pom0.y} width={pom1.x - pom0.x} height={Math.max(4, 0.35 * s)} fill={F.metal} opacity={0.55} />
          {[POMOST[0] + 0.6, (POMOST[0] + POMOST[1]) / 2, POMOST[1] - 0.6].map((x) => {
            const a = P(x, POKLAD);
            return <line key={x} x1={a.x} y1={a.y} x2={a.x} y2={yW + 30} stroke={F.metal} strokeWidth={3} opacity={0.45} />;
          })}
          <Postac x={obs.x} y={obs.y} h={hPost} color={F.violet} />
        </SvgPart>
        {torO && <path d={pts(torO)} fill="none" stroke={F.violet} strokeWidth={2} strokeDasharray="6 6" opacity={0.8} />}
        {/* statek */}
        <SvgPart id="statek" anchor={[clamp(dziob.x - 3 * s, 24, W - 24), rufa.y - POKLAD * s - 22]}>
          <path d={`${pts(kad)} Z`} fill="#2a2840" stroke={F.metal} strokeWidth={2} />
          <line x1={masztDol.x} y1={masztDol.y} x2={masztGora.x} y2={masztGora.y} stroke={F.metal} strokeWidth={Math.max(3, 0.22 * s)} strokeLinecap="round" />
          {/* żagiel zwinięty na bomie */}
          <line x1={P(xs + MASZT_X, POKLAD + 2.2).x} y1={P(0, POKLAD + 2.2).y} x2={P(xs + MASZT_X + 6.5, POKLAD + 2).x} y2={P(0, POKLAD + 2).y} stroke={F.metal} strokeWidth={2.5} opacity={0.7} />
          <rect x={P(xs + MASZT_X - 1.3, 0).x} y={P(0, yPl).y - 1} width={2.6 * s} height={5} rx={2} fill={F.metal} />
        </SvgPart>
        {torZ && <path d={pts(torZ)} fill="none" stroke={F.violet} strokeWidth={2} strokeDasharray="6 6" opacity={0.8} />}
        <SvgPart id="zeglarz" anchor={[clamp(zeglarzStopy.x - 26, 24, W - 24), zeglarzStopy.y - hPost - 18]}>
          <Postac x={zeglarzStopy.x} y={zeglarzStopy.y - 1} h={hPost} color={F.violet} />
          <line x1={ramie.x} y1={ramie.y} x2={dlon.x} y2={dlon.y} stroke={F.violet} strokeWidth={Math.max(2.5, 0.12 * s)} strokeLinecap="round" />
        </SvgPart>
        {/* tor kamienia */}
        <SvgPart id="tor">
          {t > 0 && <path d={pts(torK)} fill="none" stroke={F.accent} strokeWidth={2.8} strokeLinecap="round" opacity={0.75} />}
        </SvgPart>
        <SvgPart id="kamien" anchor={[clamp(K.x + 28, 24, W - 24), K.y]}>
          <circle cx={K.x} cy={K.y} r={Math.max(5, 0.32 * s)} fill={F.accent} />
        </SvgPart>
      </g>
    );

    const jak = (d: number) => `${fmt(d, 1)} m`;
    linie = pojazd
      ? [
          { t: `kamień – droga ${jak(dK)}`, c: F.accent, b: true },
          { t: "żeglarz – spoczywa (droga 0 m)", c: F.violet },
          { t: `obserwator na brzegu – droga ${jak(dO)}`, c: F.muted },
        ]
      : [
          { t: `kamień – droga ${jak(dK)}`, c: F.accent, b: true },
          { t: `żeglarz – droga ${jak(dZ)}`, c: F.violet },
          { t: "obserwator na brzegu – spoczywa", c: F.muted },
        ];
    kamera = pojazd ? "kamera płynie ze statkiem" : "kamera stoi na brzegu";
  } else {
    // ───────────── rower i wentyl ─────────────
    const zakres = 4.3;
    const yJ = 344; // jezdnia na ekranie
    const s = Math.min((W - 24) / zakres, 160);
    const X0 = (W - zakres * s) / 2 + 0.35 * s;
    const camX = pojazd ? V_ROWER * t : 0;
    const P = (x: number, y: number): Pt => ({ x: X0 + (x - camX) * s, y: yJ - y * s });
    const fi = (V_ROWER * t) / R; // kąt obrotu koła
    const xr = XR0 + V_ROWER * t; // oś tylnego koła
    const xf = xr + ROZSTAW; // oś przedniego koła
    // wentyl względem osi przedniego koła: startuje na dole, koło kręci się zgodnie z ruchem wskazówek
    const wRel = (f: number) => ({ x: -R * Math.sin(f), y: -R * Math.cos(f) });
    const N = 64;
    const torW: Pt[] = [];
    for (let i = 0; i <= N; i++) {
      const ti = (t * i) / N;
      const fI = (V_ROWER * ti) / R;
      const xfI = XR0 + ROZSTAW + V_ROWER * ti;
      const r = wRel(fI);
      torW.push(pojazd ? P(XR0 + ROZSTAW + r.x + camX, R + r.y) : P(xfI + r.x, R + r.y));
    }
    const dW = pojazd ? R * fi : 4 * R * (1 - Math.cos(fi / 2));
    const dOs = pojazd ? 0 : V_ROWER * t;
    const dJ = pojazd ? V_ROWER * t : 0;

    const hubR = P(xr, R);
    const hubF = P(xf, R);
    const rp = R * s;
    const wen = P(xf + wRel(fi).x, R + wRel(fi).y);
    const rysujKolo = (c: Pt, key: string) => (
      <g key={key}>
        <circle cx={c.x} cy={c.y} r={rp} fill="none" stroke={F.metal} strokeWidth={Math.max(3, 0.05 * s)} />
        {[0, 1, 2, 3, 4, 5].map((k) => {
          const a = fi + (k * Math.PI) / 3;
          return <line key={k} x1={c.x} y1={c.y} x2={c.x - rp * Math.sin(a)} y2={c.y + rp * Math.cos(a)} stroke={F.metal} strokeWidth={1.2} opacity={0.55} />;
        })}
        <circle cx={c.x} cy={c.y} r={Math.max(3, 0.03 * s)} fill={F.metal} />
      </g>
    );
    // rama (metry względem osi tylnego koła)
    const Q = (dx: number, y: number) => P(xr + dx, y);
    const supp = Q(0.48, 0.3);
    const siod = Q(0.38, 0.92);
    const kier = Q(0.93, 0.9);
    const kierD = Q(0.97, 0.74);
    const rama: [Pt, Pt][] = [
      [hubR, supp],
      [hubR, siod],
      [siod, supp],
      [siod, kier],
      [supp, kierD],
      [kier, hubF],
    ];

    // kreski na jezdni co 0,5 m, liczby co 1 m (układ jezdni)
    const kreski: ReactNode[] = [];
    for (let k = -2; k <= 24; k++) {
      const x = k * 0.5;
      const a = P(x, 0);
      if (a.x < -20 || a.x > W + 20) continue;
      kreski.push(
        <g key={k}>
          <line x1={a.x} y1={yJ} x2={a.x} y2={yJ + (k % 2 === 0 ? 12 : 7)} stroke={F.dim} strokeWidth={2} />
          {k % 2 === 0 && k >= 0 && (
            <text x={a.x} y={yJ + 30} textAnchor="middle" fontSize={14} fill={F.dim} fontFamily={FONT}>
              {k / 2} m
            </text>
          )}
        </g>,
      );
    }
    const torOs = !pojazd && t > 0 ? [P(XR0 + ROZSTAW, R), hubF] : null;

    rysunek = (
      <g clipPath={`url(#${clipId})`}>
        <SvgPart id="jezdnia" anchor={[W - 30, yJ + 30]}>
          <line x1={0} y1={yJ} x2={W} y2={yJ} stroke={F.dim} strokeWidth={2.5} />
          {kreski}
        </SvgPart>
        {torOs && <path d={pts(torOs)} fill="none" stroke={F.violet} strokeWidth={2} strokeDasharray="6 6" opacity={0.85} />}
        <SvgPart id="rower" anchor={[clamp(siod.x, 24, W - 24), siod.y - 30]}>
          {rysujKolo(hubR, "t")}
          {rysujKolo(hubF, "p")}
          {rama.map(([a, b], i) => (
            <line key={i} x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke={F.metal} strokeWidth={Math.max(2.5, 0.035 * s)} strokeLinecap="round" />
          ))}
          <rect x={siod.x - 0.09 * s} y={siod.y - 0.05 * s} width={0.2 * s} height={Math.max(4, 0.05 * s)} rx={3} fill={F.metal} />
          <line x1={kier.x - 0.06 * s} y1={kier.y - 0.04 * s} x2={kier.x + 0.06 * s} y2={kier.y - 0.06 * s} stroke={F.metal} strokeWidth={Math.max(3, 0.04 * s)} strokeLinecap="round" />
        </SvgPart>
        <SvgPart id="tor">
          {t > 0 && <path d={pts(torW)} fill="none" stroke={F.accent} strokeWidth={2.8} strokeLinecap="round" opacity={0.8} />}
        </SvgPart>
        <SvgPart id="wentyl" anchor={[clamp(hubF.x + rp + 26, 24, W - 24), hubF.y - rp - 6]}>
          <circle cx={wen.x} cy={wen.y} r={Math.max(5.5, 0.05 * s)} fill={F.accent} />
        </SvgPart>
      </g>
    );

    const jak = (d: number) => `${fmt(d, 2)} m`;
    linie = pojazd
      ? [
          { t: `kamyk – droga ${jak(dW)}`, c: F.accent, b: true },
          { t: "oś koła – spoczywa (droga 0 m)", c: F.violet },
          { t: `jezdnia – droga ${jak(dJ)}`, c: F.muted },
        ]
      : [
          { t: `kamyk – droga ${jak(dW)}`, c: F.accent, b: true },
          { t: `oś koła – droga ${jak(dOs)}`, c: F.violet },
          { t: "jezdnia – spoczywa", c: F.muted },
        ];
    kamera = pojazd ? "kamera jedzie z rowerem" : "kamera stoi przy jezdni";
  }

  const sw = Math.min(narrow ? W - 32 : 330, W - 32);
  return (
    <SvgStage ref={svgRef} viewBox={`0 0 ${W} ${H}`}>
      <defs>
        <clipPath id={clipId}>
          <rect x={0} y={150} width={W} height={H - 150 - 50} />
        </clipPath>
      </defs>
      <Wybor
        x={16}
        y={yWyb}
        w={sw}
        label="Skąd patrzysz"
        value={pojazd ? "pojazd" : "ziemia"}
        on={ustawWidok}
        options={kolo ? [{ v: "ziemia", label: "z jezdni" }, { v: "pojazd", label: "z roweru" }] : [{ v: "ziemia", label: "z brzegu" }, { v: "pojazd", label: "ze statku" }]}
      />
      <SvgPart id="liczby" anchor={[W - 30, yNap - 4]}>
        <text x={16} y={yNap - 13} fontSize={14} fill={F.muted} fontFamily={FONT}>
          {pojazd ? (kolo ? "względem roweru, w czasie " : "względem statku, w czasie ") : kolo ? "względem jezdni, w czasie " : "względem brzegu, w czasie "}
          {fmt(t, 2)} s:
        </text>
        <Napisy x={16} y={yNap + 10} lines={linie} size={fs} gap={21} />
      </SvgPart>
      {rysunek}
      <Btn x={16} y={H - 46} w={124} label={btn.label} icon={btn.icon} on={run.toggle} />
      <text x={W - 16} y={H - 30} textAnchor="end" fontSize={14} fill={F.dim} fontFamily={FONT}>
        {kamera}
      </text>
      <text x={W - 16} y={H - 12} textAnchor="end" fontSize={13.5} fill={F.dim} fontFamily={FONT}>
        film zwolniony {kolo ? "5 razy" : "2,5 raza"}
      </text>
    </SvgStage>
  );
}
