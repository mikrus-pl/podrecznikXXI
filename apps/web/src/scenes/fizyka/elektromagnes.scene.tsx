/**
 * Elektromagnes i silnik elektryczny (SVG, bez three.js). Dwa tryby (`tryb`).
 * zespół: f8
 *
 * Tryb "elektromagnes": zwojnica (drut nawinięty na żelazny rdzeń) połączona z baterią przez wyłącznik.
 *   Bieguny zwojnicy z reguły prawej dłoni: gdy w przednich zwojach (bliżej patrzącego) prąd płynie w górę,
 *   lewy koniec jest biegunem N. Siła elektromagnesu s = (I / 2 A) · (n / 200 zwojów) – rośnie z natężeniem
 *   prądu i z liczbą zwojów. Z żelaznym rdzeniem elektromagnes podnosi round(12·s) spinaczy; bez rdzenia pole
 *   jest kilkaset razy słabsze – nie podnosi żadnego (to uproszczenie: nasycenie rdzenia pomijamy).
 *   Z prawej może stać magnes sztabkowy na wózku, zwrócony do zwojnicy biegunem N: przyciąganie albo
 *   odpychanie zależy od bieguna zwojnicy po tej stronie. Żelazny rdzeń sam też jest lekko przyciągany przez
 *   magnes (także bez prądu) – liczymy to jako stałe przyciąganie 0,15.
 * Tryb "silnik": dwa nieruchome magnesy (N z lewej, S z prawej; pole od lewej do prawej) i obracający się
 *   elektromagnes (wirnik) z komutatorem i szczotkami. Moment obrotowy τ = −z·K·sin φ, gdzie φ – kąt wirnika
 *   od poziomu (przeciwnie do wskazówek zegara), z = +1, gdy koniec A wirnika jest biegunem N, z = −1 – gdy S,
 *   z = 0 – brak prądu. Komutator odwraca prąd w wirniku co pół obrotu (z = −znak(sin φ); w przerwie
 *   ±4° od poziomu prąd nie płynie), więc moment zawsze kręci wirnik w tę samą stronę. Bez komutatora
 *   (dwa pełne pierścienie) z jest stałe: wirnik waha się wokół położenia, w którym N wirnika patrzy na S
 *   magnesu, i staje. Ruch: φ'' = τ − c·φ' (K = 9, c = 1,2 – tarcie umowne), całkowany krokiem 1/240 s.
 *   Przycisk w scenie: uruchom / pauza / dalej (przebieg 20 s).
 *
 * Elementy (id → YAML `parts`):
 *   elektromagnes: "zwojnica", "rdzen", "bateria", "wylacznik", "bieguny", "linie", "spinacze", "magnes"
 *   silnik:        "magnes-n", "magnes-s", "wirnik", "komutator", "szczotki", "bateria", "moment"
 * Stan (`controls` / `state` / `params`):
 *   tryb       "elektromagnes" | "silnik" (domyślnie "elektromagnes")
 *   wlacznik   bool – prąd płynie (domyślnie true)
 *   prad       natężenie prądu 0–2 A (domyślnie 1)
 *   zwoje      50 | 100 | 200 (domyślnie 100)
 *   rdzen      bool – żelazny rdzeń w zwojnicy (domyślnie true)
 *   kierunek   "a" | "b" – kierunek prądu (domyślnie "a": w przednich zwojach w górę)
 *   linie      bool – linie pola magnetycznego (domyślnie false)
 *   magnes     bool – magnes na wózku obok zwojnicy (domyślnie false)
 *   komutator  bool – silnik z komutatorem (domyślnie true)
 *   kat        położenie startowe wirnika w stopniach (domyślnie 90 – pionowo, koniec A u góry)
 */
import { useMemo, useRef } from "react";
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { Btn, runLabel, useRun } from "./dzialo-newtona-wspolne";
import { F, FONT, clamp, fmt, useElementSize, viewWidth } from "./svg-wspolne";

const H = 440;
const S_SZARY = "#d3d6ea";
const RDZEN = "#7d8296";
const DRUT = F.copper;

type Pt = { x: number; y: number };

function Grot({ p, d, kolor, s = 1 }: { p: Pt; d: Pt; kolor: string; s?: number }) {
  const l = Math.hypot(d.x, d.y) || 1;
  const u = { x: d.x / l, y: d.y / l };
  const px = -u.y;
  const py = u.x;
  return (
    <polygon
      points={`${p.x + u.x * 7 * s},${p.y + u.y * 7 * s} ${p.x - u.x * 5 * s + px * 5.5 * s},${p.y - u.y * 5 * s + py * 5.5 * s} ${p.x - u.x * 5 * s - px * 5.5 * s},${p.y - u.y * 5 * s - py * 5.5 * s}`}
      fill={kolor}
    />
  );
}

function Biegun({ x, y, n, r = 15 }: { x: number; y: number; n: boolean; r?: number }) {
  return (
    <g>
      <circle cx={x} cy={y} r={r} fill={n ? F.violet : S_SZARY} stroke={F.ink} strokeWidth={2} />
      <text x={x} y={y + 6} textAnchor="middle" fontSize={r * 1.15} fontWeight={700} fill={F.ink} fontFamily={FONT}>
        {n ? "N" : "S"}
      </text>
    </g>
  );
}

function Spinacz({ x, y, obrot = 0 }: { x: number; y: number; obrot?: number }) {
  return (
    <rect
      x={x - 6}
      y={y}
      width={12}
      height={24}
      rx={6}
      fill="none"
      stroke="#c9cde0"
      strokeWidth={2.2}
      transform={obrot ? `rotate(${obrot} ${x} ${y + 12})` : undefined}
    />
  );
}

/* ───────────────────────── tryb: elektromagnes ───────────────────────── */

function Elektromagnes({ W }: { W: number }) {
  const wl = useSceneValue<unknown>("wlacznik", true) !== false;
  const I = clamp(Number(useSceneValue("prad", 1)) || 0, 0, 2);
  const zwojeIn = Number(useSceneValue("zwoje", 100));
  const zwoje = [50, 100, 200].includes(zwojeIn) ? zwojeIn : 100;
  const rdzen = useSceneValue<unknown>("rdzen", true) !== false;
  const kierunek = String(useSceneValue("kierunek", "a")) === "b" ? -1 : 1;
  const linie = !!useSceneValue("linie", false);
  const zMagnesem = !!useSceneValue("magnes", false);

  const prad = wl ? I : 0;
  const s = (prad / 2) * (zwoje / 200);
  const podnosi = rdzen ? Math.round(12 * s) : 0;
  const plynie = prad > 0.01;
  // kierunek = 1: w przednich zwojach prąd w górę → lewy koniec N
  const lewyN = kierunek > 0;

  const yc = 150;
  const Lc = clamp(W * 0.44, 180, 300);
  const xl = Math.round(W / 2 - Lc / 2 - (zMagnesem ? Math.min(60, W * 0.08) : 0));
  const xr = xl + Lc;
  const hz = 46; // wysokość zwojnicy
  const narysowane = zwoje === 50 ? 6 : zwoje === 100 ? 10 : 16;
  const krok = (Lc - 20) / narysowane;

  // magnes na wózku: N zwrócone w lewo (do zwojnicy)
  const prawyN = !lewyN;
  const silaMag = (plynie ? (prawyN ? -1 : 1) * s * 1.2 : 0) + (rdzen ? 0.15 : 0); // + przyciąganie, − odpychanie
  const przes = zMagnesem ? clamp(silaMag, -1, 1) * -10 : 0;
  const xMag = xr + 40 + przes;

  const yBat = 354;
  const kolorPradu = F.minus;

  // linie pola – owale wokół zwojnicy, siła widoczna w przezroczystości
  const silaPola = plynie ? clamp(0.25 + s * (rdzen ? 1 : 0.4), 0, 1) : 0;

  const lifted = Array.from({ length: podnosi }, (_, i) => {
    const lewy = i % 2 === 0;
    const k = Math.floor(i / 2);
    const rzad = Math.floor(k / 3);
    const wRzedzie = k % 3;
    const x = lewy ? xl + 14 + wRzedzie * 15 : xr - 14 - wRzedzie * 15;
    return { x, y: yc + hz / 2 + 2 + rzad * 22, obrot: (wRzedzie - 1) * 10 };
  });
  const lezace = 12 - podnosi;

  return (
    <>

      {/* linie pola */}
      {linie && silaPola > 0 && (
        <SvgPart id="linie" anchor={[(xl + xr) / 2, yc - hz / 2 - 62]}>
          <g opacity={silaPola}>
            {[44, 74].map((ry, i) => (
              <g key={i}>
                <ellipse cx={(xl + xr) / 2} cy={yc} rx={Lc / 2 + 30 + i * 26} ry={ry} fill="none" stroke={F.violet} strokeWidth={2} strokeDasharray={i ? "6 6" : undefined} />
                {/* na zewnątrz od N do S */}
                <Grot p={{ x: (xl + xr) / 2, y: yc - ry }} d={{ x: lewyN ? 1 : -1, y: 0 }} kolor={F.violet} />
                <Grot p={{ x: (xl + xr) / 2, y: yc + ry }} d={{ x: lewyN ? 1 : -1, y: 0 }} kolor={F.violet} />
              </g>
            ))}
            {/* w środku od S do N */}
            <line x1={xl - 30} y1={yc} x2={xr + 30} y2={yc} stroke={F.violet} strokeWidth={2} />
            <Grot p={{ x: (xl + xr) / 2 - 40, y: yc }} d={{ x: lewyN ? -1 : 1, y: 0 }} kolor={F.violet} />
          </g>
        </SvgPart>
      )}

      {/* rdzeń */}
      <SvgPart id="rdzen" anchor={[xl - 26, yc - 30]}>
        {rdzen ? (
          <rect x={xl - 14} y={yc - 15} width={Lc + 28} height={30} rx={4} fill={RDZEN} />
        ) : (
          <rect x={xl - 4} y={yc - 15} width={Lc + 8} height={30} rx={4} fill="none" stroke={F.dim} strokeDasharray="5 5" />
        )}
      </SvgPart>

      {/* zwojnica */}
      <SvgPart id="zwojnica" anchor={[(xl + xr) / 2, yc - hz / 2 - 20]}>
        {Array.from({ length: narysowane }, (_, i) => {
          const x = xl + 10 + i * krok;
          return (
            <g key={i}>
              <path d={`M${x},${yc + hz / 2} L${x + krok * 0.5},${yc - hz / 2}`} stroke={DRUT} strokeWidth={4} strokeLinecap="round" fill="none" />
              {plynie && i % 2 === 1 && (
                <Grot p={{ x: x + krok * 0.25, y: yc }} d={{ x: krok * 0.5, y: kierunek > 0 ? -hz : hz }} kolor={kolorPradu} s={0.8} />
              )}
            </g>
          );
        })}
      </SvgPart>

      {/* bieguny */}
      {plynie && (
        <SvgPart id="bieguny" anchor={[xl - 38, yc + 40]}>
          <Biegun x={xl - 34} y={yc - 34} n={lewyN} />
          <Biegun x={xr + 34} y={yc - 34} n={!lewyN} />
        </SvgPart>
      )}

      {/* przewody do baterii */}
      <path
        d={`M${xl + 10},${yc + hz / 2} L${xl + 10},${yBat} L${(xl + xr) / 2 - 40},${yBat} M${(xl + xr) / 2 + 20},${yBat} L${xr - 10},${yBat} L${xr - 10},${yc + hz / 2}`}
        fill="none"
        stroke="#8e93b8"
        strokeWidth={3}
      />

      {/* bateria i wyłącznik */}
      <SvgPart id="bateria" anchor={[(xl + xr) / 2 - 20, yBat + 36]}>
        <line x1={(xl + xr) / 2 - 40} y1={yBat - 16} x2={(xl + xr) / 2 - 40} y2={yBat + 16} stroke={F.text} strokeWidth={3} />
        <line x1={(xl + xr) / 2 - 30} y1={yBat - 8} x2={(xl + xr) / 2 - 30} y2={yBat + 8} stroke={F.text} strokeWidth={6} />
        <line x1={(xl + xr) / 2 - 30} y1={yBat} x2={(xl + xr) / 2 - 6} y2={yBat} stroke="#8e93b8" strokeWidth={3} />
        <text x={(xl + xr) / 2 - 46} y={yBat - 22} textAnchor="middle" fontSize={17} fill={F.plus} fontFamily={FONT}>
          {kierunek > 0 ? "+" : "−"}
        </text>
        <text x={(xl + xr) / 2 - 24} y={yBat - 22} textAnchor="middle" fontSize={17} fill={F.minus} fontFamily={FONT}>
          {kierunek > 0 ? "−" : "+"}
        </text>
      </SvgPart>
      <SvgPart id="wylacznik" anchor={[(xl + xr) / 2 + 20, yBat - 30]}>
        <circle cx={(xl + xr) / 2 - 6} cy={yBat} r={3.5} fill={F.text} />
        <circle cx={(xl + xr) / 2 + 20} cy={yBat} r={3.5} fill={F.text} />
        <line
          x1={(xl + xr) / 2 - 6}
          y1={yBat}
          x2={wl ? (xl + xr) / 2 + 20 : (xl + xr) / 2 + 14}
          y2={wl ? yBat : yBat - 18}
          stroke={F.text}
          strokeWidth={3}
          strokeLinecap="round"
        />
      </SvgPart>
      <text x={xl - 4} y={yBat + 36} fontSize={16} fill={F.muted} fontFamily={FONT}>
        {`${zwoje} zwojów · ${fmt(prad, 1)} A`}
      </text>

      {/* spinacze */}
      <SvgPart id="spinacze" anchor={[(xl + xr) / 2 + 30, yc + 120]}>
        {lifted.map((p, i) => (
          <Spinacz key={i} x={p.x} y={p.y} obrot={p.obrot} />
        ))}
        {Array.from({ length: lezace }, (_, i) => (
          <g key={`l${i}`} transform={`rotate(90 ${(xl + xr) / 2 - 66 + (i % 6) * 26} ${yc + 136 - Math.floor(i / 6) * 9})`}>
            <Spinacz x={(xl + xr) / 2 - 66 + (i % 6) * 26} y={yc + 124 - Math.floor(i / 6) * 9} />
          </g>
        ))}
      </SvgPart>

      {/* magnes na wózku */}
      {zMagnesem && (
        <SvgPart id="magnes" anchor={[xMag + 60, yc - 44]}>
          <rect x={xMag} y={yc - 16} width={44} height={32} rx={3} fill={F.violet} />
          <rect x={xMag + 44} y={yc - 16} width={44} height={32} rx={3} fill={S_SZARY} />
          <text x={xMag + 22} y={yc + 6} textAnchor="middle" fontSize={16} fontWeight={700} fill={F.ink} fontFamily={FONT}>
            N
          </text>
          <text x={xMag + 66} y={yc + 6} textAnchor="middle" fontSize={16} fontWeight={700} fill={F.ink} fontFamily={FONT}>
            S
          </text>
          <circle cx={xMag + 16} cy={yc + 22} r={6} fill="#4a4866" />
          <circle cx={xMag + 72} cy={yc + 22} r={6} fill="#4a4866" />
          {Math.abs(silaMag) > 0.05 && (
            <g>
              <line
                x1={xMag + 44}
                y1={yc + 46}
                x2={xMag + 44 + (silaMag > 0 ? -1 : 1) * (14 + 40 * Math.min(1, Math.abs(silaMag)))}
                y2={yc + 46}
                stroke={F.accent}
                strokeWidth={3.5}
                strokeLinecap="round"
              />
              <Grot
                p={{ x: xMag + 44 + (silaMag > 0 ? -1 : 1) * (18 + 40 * Math.min(1, Math.abs(silaMag))), y: yc + 46 }}
                d={{ x: silaMag > 0 ? -1 : 1, y: 0 }}
                kolor={F.accent}
              />
            </g>
          )}
        </SvgPart>
      )}

      <text x={16} y={H - 14} fontSize={17} fontWeight={600} fill={podnosi > 0 ? F.accent : F.text} fontFamily={FONT}>
        {!plynie ? "prąd nie płynie – zwojnica nie jest magnesem" : podnosi > 0 ? `podnosi spinaczy: ${podnosi}` : rdzen ? "za słaby, by podnieść spinacz" : "bez rdzenia: nie podnosi spinaczy"}
      </text>
    </>
  );
}

/* ───────────────────────── tryb: silnik ───────────────────────── */

const K = 9;
const C = 1.2;
const DT = 1 / 240;
const DUR = 20;
const WYBIEG = 4;
const PRZERWA = Math.sin((4 * Math.PI) / 180);

function znakWirnika(phi: number, komutator: boolean, kier: number) {
  if (!komutator) return kier;
  const s = Math.sin(phi);
  if (Math.abs(s) < PRZERWA) return 0;
  return -Math.sign(s) * kier;
}

function Silnik({ W }: { W: number }) {
  const scene = useScene();
  const komutator = useSceneValue<unknown>("komutator", true) !== false;
  const wl = useSceneValue<unknown>("wlacznik", true) !== false;
  const kier = String(useSceneValue("kierunek", "a")) === "b" ? -1 : 1;
  const kat0 = ((Number(useSceneValue("kat", 90)) || 0) * Math.PI) / 180;

  const run = useRun(`${komutator}|${wl}|${kier}|${kat0}|${scene.step}`, DUR, scene.motion > 0 && wl);

  // całkowanie od początku przebiegu (z zapamiętaniem ostatniego stanu, żeby nie liczyć od zera co klatkę)
  const pamiec = useRef<{ klucz: string; t: number; phi: number; om: number; obr: number }>({ klucz: "", t: 0, phi: kat0, om: 0, obr: 0 });
  const klucz = `${komutator}|${wl}|${kier}|${kat0}`;
  let p = pamiec.current;
  if (p.klucz !== klucz || run.t < p.t) p = { klucz, t: 0, phi: kat0, om: 0, obr: 0 };
  let { t, phi, om } = p;
  const phiStart = kat0;
  // w ostatnich sekundach przebiegu wyłączamy prąd – wirnik zwalnia przez tarcie i staje
  const zasilany = (czas: number) => wl && czas < DUR - WYBIEG;
  while (t + DT <= run.t) {
    const z = zasilany(t) ? znakWirnika(phi, komutator, kier) : 0;
    const tau = -z * K * Math.sin(phi);
    om += (tau - C * om) * DT;
    phi += om * DT;
    t += DT;
  }
  const obr = Math.floor(Math.abs(phi - phiStart) / (2 * Math.PI));
  pamiec.current = { klucz, t, phi, om, obr };

  const z = zasilany(run.t) ? znakWirnika(phi, komutator, kier) : 0;
  const tau = -z * K * Math.sin(phi);
  const wybieg = wl && run.t >= DUR - WYBIEG;

  const cx = W / 2;
  const yc = 180;
  const R = clamp(W * 0.17, 70, 110); // połowa długości wirnika
  const gap = R + 26;
  const magW = clamp(W * 0.13, 50, 90);
  const u = { x: Math.cos(phi), y: -Math.sin(phi) }; // na ekranie (oś y w dół)
  const A = { x: cx + u.x * R, y: yc + u.y * R };
  const B = { x: cx - u.x * R, y: yc - u.y * R };
  const kDeg = (-phi * 180) / Math.PI;
  const yBat = 372;
  const rk = 18; // promień komutatora

  const label = runLabel(run, DUR, run.t >= DUR ? "jeszcze raz" : "uruchom");

  // łuk momentu nad wirnikiem; kąty ekranowe (oś y w dół): rosnący kąt = zgodnie z ruchem wskazówek zegara
  const mom = clamp(Math.abs(tau) / K, 0, 1);
  const przeciwnie = tau > 0; // tau > 0: przeciwnie do ruchu wskazówek zegara
  const rl = R + 30;
  const rozp = 0.35 + 0.65 * mom;
  const a0 = przeciwnie ? -Math.PI / 2 + 0.5 : -Math.PI / 2 - 0.5;
  const a1 = przeciwnie ? a0 - rozp : a0 + rozp;
  const p0 = { x: cx + Math.cos(a0) * rl, y: yc + Math.sin(a0) * rl };
  const p1 = { x: cx + Math.cos(a1) * rl, y: yc + Math.sin(a1) * rl };
  const styczna = przeciwnie ? { x: Math.sin(a1), y: -Math.cos(a1) } : { x: -Math.sin(a1), y: Math.cos(a1) };

  return (
    <>
      {/* magnesy (stojan) */}
      <SvgPart id="magnes-n" anchor={[cx - gap - magW / 2, yc - 70]}>
        <rect x={cx - gap - magW} y={yc - 60} width={magW} height={120} rx={6} fill={F.violet} />
        <text x={cx - gap - magW / 2} y={yc + 8} textAnchor="middle" fontSize={24} fontWeight={700} fill={F.ink} fontFamily={FONT}>
          N
        </text>
      </SvgPart>
      <SvgPart id="magnes-s" anchor={[cx + gap + magW / 2, yc - 70]}>
        <rect x={cx + gap} y={yc - 60} width={magW} height={120} rx={6} fill={S_SZARY} />
        <text x={cx + gap + magW / 2} y={yc + 8} textAnchor="middle" fontSize={24} fontWeight={700} fill={F.ink} fontFamily={FONT}>
          S
        </text>
      </SvgPart>

      {/* moment – w którą stronę kręci */}
      {mom > 0.02 && (
        <SvgPart id="moment" anchor={[cx, yc - rl - 22]}>
          <path
            d={`M${p0.x},${p0.y} A${rl},${rl} 0 0 ${przeciwnie ? 0 : 1} ${p1.x},${p1.y}`}
            fill="none"
            stroke={F.accent}
            strokeWidth={3.5}
            strokeLinecap="round"
            opacity={0.35 + 0.65 * mom}
          />
          <Grot p={p1} d={styczna} kolor={F.accent} />
        </SvgPart>
      )}

      {/* wirnik: elektromagnes na osi */}
      <SvgPart id="wirnik" anchor={[cx + R * 0.5, yc + 52]}>
        <g transform={`rotate(${kDeg} ${cx} ${yc})`}>
          <rect x={cx - R} y={yc - 14} width={2 * R} height={28} rx={5} fill={RDZEN} />
          {Array.from({ length: 9 }, (_, i) => {
            const x = cx - R * 0.72 + (i * R * 1.44) / 8;
            return i === 4 ? null : <line key={i} x1={x} y1={yc + 19} x2={x + 7} y2={yc - 19} stroke={DRUT} strokeWidth={3.5} strokeLinecap="round" />;
          })}
          <circle cx={cx + R - 8} cy={yc} r={4} fill={F.text} />
        </g>
        {z !== 0 && (
          <>
            <Biegun x={A.x} y={A.y} n={z > 0} r={13} />
            <Biegun x={B.x} y={B.y} n={z < 0} r={13} />
          </>
        )}
      </SvgPart>

      {/* komutator na osi (bliżej patrzącego) i szczotki */}
      <SvgPart id="komutator" anchor={[cx - 40, yc - 30]}>
        {komutator ? (
          <g transform={`rotate(${kDeg} ${cx} ${yc})`}>
            <path d={`M${cx - rk + 2},${yc - 2} A${rk - 2},${rk - 2} 0 0 1 ${cx + rk - 2},${yc - 2} Z`} fill={F.copper} />
            <path d={`M${cx - rk + 2},${yc + 2} A${rk - 2},${rk - 2} 0 0 0 ${cx + rk - 2},${yc + 2} Z`} fill="#b5703f" />
          </g>
        ) : (
          <g>
            <circle cx={cx} cy={yc} r={rk - 2} fill={F.copper} />
            <circle cx={cx} cy={yc} r={rk - 9} fill="#b5703f" />
          </g>
        )}
        <circle cx={cx} cy={yc} r={3} fill={F.ink} />
      </SvgPart>
      <SvgPart id="szczotki" anchor={[cx + 40, yc + 34]}>
        <rect x={cx - rk - 12} y={yc - 6} width={12} height={12} rx={2} fill="#3a3a48" stroke="#8e93b8" />
        <rect x={cx + rk} y={yc - 6} width={12} height={12} rx={2} fill="#3a3a48" stroke="#8e93b8" />
      </SvgPart>

      {/* przewody i bateria */}
      <path d={`M${cx - rk - 12},${yc} L${cx - rk - 22},${yc} L${cx - rk - 22},${yBat} L${cx - 14},${yBat}`} fill="none" stroke="#8e93b8" strokeWidth={2.5} />
      <path d={`M${cx + rk + 12},${yc} L${cx + rk + 22},${yc} L${cx + rk + 22},${yBat} L${cx + 14},${yBat}`} fill="none" stroke="#8e93b8" strokeWidth={2.5} />
      <SvgPart id="bateria" anchor={[cx + 50, yBat + 26]}>
        <line x1={cx - 6} y1={yBat - 16} x2={cx - 6} y2={yBat + 16} stroke={F.text} strokeWidth={3} />
        <line x1={cx + 6} y1={yBat - 8} x2={cx + 6} y2={yBat + 8} stroke={F.text} strokeWidth={6} />
        {!wl && <line x1={cx - 20} y1={yBat - 20} x2={cx + 20} y2={yBat + 20} stroke={F.plus} strokeWidth={2} />}
      </SvgPart>

      <g fontFamily={FONT} pointerEvents="none">
        <text x={16} y={30} fontSize={17} fontWeight={600} fill={F.text}>
          {`pełnych obrotów: ${obr}`}
        </text>
        <text x={16} y={54} fontSize={16} fill={F.muted}>
          {!wl ? "prąd nie płynie" : wybieg ? "prąd wyłączony – wirnik zwalnia" : z === 0 ? "przerwa w komutatorze – brak prądu" : komutator ? "komutator odwraca prąd co pół obrotu" : "pierścienie: prąd w jedną stronę"}
        </text>
      </g>
      <Btn x={W - 166} y={H - 56} w={150} label={label.label} icon={label.icon} on={run.toggle} />
    </>
  );
}

export default function ElektromagnesScena() {
  const tryb = String(useSceneValue("tryb", "elektromagnes"));
  const [ref, size] = useElementSize<SVGSVGElement>();
  const W = viewWidth(size, H, 400, 820, 720);
  const opis = useMemo(() => (tryb === "silnik" ? "Silnik elektryczny: elektromagnes między magnesami" : "Elektromagnes: zwojnica z rdzeniem"), [tryb]);
  return (
    <SvgStage ref={ref} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={opis}>
      {tryb === "silnik" ? <Silnik W={W} /> : <Elektromagnes W={W} />}
    </SvgStage>
  );
}
