/**
 * Pięć modeli atomu i doświadczenie, które zmieniło paradygmat (SVG, bez three.js) – chemia kl. I LO,
 * lekcja „Jak zmienia się paradygmat: pięć modeli atomu”.
 *
 * U góry oś czasu (1803 Dalton → 1904 Thomson → 1911 Rutherford → 1913 Bohr → 1926 model kwantowo-mechaniczny);
 * kliknięcie w punkt osi zmienia etap. Pod spodem jeden z dwóch widoków:
 *   widok "atom"  – portret tego samego atomu (11 elektronów, jak w sodzie) w wybranym modelu: jednolita kulka /
 *                   dodatnia kula z elektronami / maleńkie jądro i pusta przestrzeń / powłoki K, L, M (2, 8, 1) /
 *                   chmura prawdopodobieństwa. Na dole: jaki fakt doświadczalny wymusił ten model.
 *   widok "folia" – doświadczenie ze złotą folią w powiększeniu do jednego atomu: wiązka cząstek α pada na atom
 *                   zbudowany według modelu Thomsona (`cel: thomson` – przewidywanie) albo z jądrem (`cel: jadro`).
 *                   Przycisk „strzelaj” wypuszcza serię 2000 cząstek (ok. 12 s; w trakcie „pauza” / „dalej”),
 *                   ekran wokół atomu zbiera trafienia, licznik dzieli je na: prawie prosto (< 10°),
 *                   odchylone (10–90°), odbite wstecz (> 90°).
 *
 * Model rozpraszania jest liczony (zob. `ewolucja-modeli-atomu-wspolne.tsx`): odpychanie kulombowskie, parametr
 * zderzenia losowany równomiernie po przekroju atomu. Jądro w scenie jest ogromnie powiększone (najmniejsza
 * odległość zbliżenia d = 6 przy promieniu atomu 95 – w rzeczywistości jądro jest ok. 100 000 razy mniejsze od
 * atomu), dlatego wstecz odbija się 1 cząstka na 1000 (2 z 2000), a nie 1 na 8000 jak w prawdziwej folii.
 * Wynik serii: jądro – 1763 prosto, 235 odchylonych, 2 wstecz; atom Thomsona – 2000 prosto (odchylenie do 3°).
 *
 * Elementy (id → YAML `parts`): "os-czasu", "atom", "ladunek-dodatni", "elektrony", "jadro", "powloki", "chmura",
 *   "anomalia", "zrodlo", "folia", "ekran", "licznik".
 * Stan (`params` / `state` / `controls`):
 *   etap   "dalton" | "thomson" | "rutherford" | "bohr" | "kwantowy"   (domyślnie "dalton"; scena woła
 *          `setValue("etap", …)` po kliknięciu osi czasu, więc w osadzeniu `etap` powinien być w `controls`)
 *   widok  "atom" | "folia"                                             ("atom")
 *   cel    "thomson" | "jadro" – z czego zbudowany jest atom folii      ("jadro")
 *   auto   seria rusza sama po wejściu w krok                           (false)
 *   gotowe od razu wynik całej serii, bez animacji (kroki omawiające wynik) (false)
 */
import { useMemo, type ReactElement } from "react";
import { SvgPart, SvgStage, seeded, useScene, useSceneValue } from "../kit";
import { Guzik, STYL_GUZIKA, useNaEkranie, usePlayer, useStanKroku } from "../fizyka/rozpad-jadra-wspolne";
import { C, FONT, useElementSize, viewWidth } from "./svg-wspolne";
import { naTorze, seria, type Cel, type Tor } from "./ewolucja-modeli-atomu-wspolne";

const H = 440;
const FS = 16.5;

type Etap = "dalton" | "thomson" | "rutherford" | "bohr" | "kwantowy";
const ETAPY: { id: Etap; rok: string; nazwa: string; opis: string; skad: string }[] = [
  { id: "dalton", rok: "1803", nazwa: "Dalton", opis: "niepodzielna, jednolita kulka", skad: "stały skład związków i zachowanie masy" },
  { id: "thomson", rok: "1904", nazwa: "Thomson", opis: "dodatnia kula z elektronami", skad: "odkrycie elektronu w promieniach katodowych" },
  { id: "rutherford", rok: "1911", nazwa: "Rutherford", opis: "maleńkie jądro i pusta przestrzeń", skad: "cząstki α odbite wstecz od złotej folii" },
  { id: "bohr", rok: "1913", nazwa: "Bohr", opis: "elektrony na powłokach K, L, M", skad: "trwałość atomu i ostre linie widmowe" },
  { id: "kwantowy", rok: "1926", nazwa: "Model kwantowo-mechaniczny", opis: "chmura prawdopodobieństwa", skad: "falowa natura elektronu, widma wielu atomów" },
];

/* doświadczenie */
const N = 2000;
const R_ATOMU = 95;
const R_EKRANU = 125;
const D_ZBLIZENIA = 6;
const CZAS_SERII = 12; // s
const CZAS_LOTU = 0.7; // s – przelot jednej cząstki przez kadr
const PROBEK_LOTU = (2 * R_EKRANU + 30) / 4;

const ZLOTO = "#f0cf5a";

function Elektron({ x, y, r = 6.5 }: { x: number; y: number; r?: number }) {
  return (
    <g>
      <circle cx={x} cy={y} r={r} fill={C.elektron} stroke="rgba(255,255,255,0.4)" strokeWidth={1} />
      <line x1={x - r * 0.5} y1={y} x2={x + r * 0.5} y2={y} stroke={C.ink} strokeWidth={1.8} strokeLinecap="round" />
    </g>
  );
}

/** Portret atomu w danym modelu. */
function Portret({ etap, cx, cy, R }: { etap: Etap; cx: number; cy: number; R: number }) {
  const chmura = useMemo(() => {
    const rnd = seeded(11);
    const out: ReactElement[] = [];
    const warstwy: [number, number, number][] = [
      [0.3, 0.1, 150],
      [0.6, 0.13, 420],
      [0.88, 0.16, 130],
    ];
    let key = 0;
    for (const [r0, sig, ile] of warstwy) {
      for (let i = 0; i < ile; i++) {
        // przybliżenie rozkładu normalnego sumą trzech losowań
        const g = (rnd() + rnd() + rnd() - 1.5) * 2;
        const r = Math.max(0.02, r0 + g * sig);
        const a = rnd() * Math.PI * 2;
        out.push(<circle key={key++} cx={Math.cos(a) * r} cy={Math.sin(a) * r} r={0.016} />);
      }
    }
    return out;
  }, []);

  if (etap === "dalton") {
    return (
      <SvgPart id="atom" anchor={[cx + R * 0.62, cy - R * 0.62]}>
        <circle cx={cx} cy={cy} r={R * 0.8} fill={C.metal} fillOpacity={0.85} stroke="rgba(255,255,255,0.45)" strokeWidth={1.5} />
      </SvgPart>
    );
  }
  if (etap === "thomson") {
    const rnd = seeded(5);
    const el: [number, number][] = [[0, 0]];
    for (let i = 0; i < 4; i++) el.push([Math.cos((i * Math.PI) / 2 + 0.5) * 0.36, Math.sin((i * Math.PI) / 2 + 0.5) * 0.36]);
    for (let i = 0; i < 6; i++) el.push([Math.cos((i * Math.PI) / 3 + 0.1) * (0.66 + rnd() * 0.06), Math.sin((i * Math.PI) / 3 + 0.1) * (0.66 + rnd() * 0.06)]);
    return (
      <>
        <SvgPart id="ladunek-dodatni" anchor={[cx + R * 0.62, cy - R * 0.62]}>
          <circle cx={cx} cy={cy} r={R * 0.85} fill={C.proton} fillOpacity={0.24} stroke={C.proton} strokeWidth={1.5} />
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <text key={i} x={cx + Math.cos(i * 1.047 + 0.62) * R * 0.5} y={cy + Math.sin(i * 1.047 + 0.62) * R * 0.5 + 6} textAnchor="middle" fontSize={18} fontWeight={700} fill={C.proton} opacity={0.75} fontFamily={FONT}>
              +
            </text>
          ))}
        </SvgPart>
        <SvgPart id="elektrony" anchor={[cx - R * 0.6, cy + R * 0.66]}>
          {el.map(([x, y], i) => (
            <Elektron key={i} x={cx + x * R} y={cy + y * R} />
          ))}
        </SvgPart>
      </>
    );
  }
  const jadro = (r: number) => (
    <SvgPart id="jadro" anchor={[cx + 22, cy - 22]}>
      <circle cx={cx} cy={cy} r={14} fill="transparent" />
      <circle cx={cx} cy={cy} r={r} fill={C.proton} stroke="rgba(255,255,255,0.5)" strokeWidth={1} />
    </SvgPart>
  );
  if (etap === "rutherford") {
    const orbity = [0, 60, 120];
    const ile = [4, 4, 3];
    return (
      <>
        <SvgPart id="atom" anchor={[cx + R * 0.72, cy - R * 0.72]}>
          <circle cx={cx} cy={cy} r={R} fill="rgba(255,255,255,0.02)" stroke={C.dim} strokeWidth={1.2} strokeDasharray="3 6" />
        </SvgPart>
        <SvgPart id="elektrony" anchor={[cx - R * 0.72, cy + R * 0.6]}>
          {orbity.map((kat, o) => (
            <g key={o} transform={`rotate(${kat} ${cx} ${cy})`}>
              <ellipse cx={cx} cy={cy} rx={R * 0.92} ry={R * 0.34} fill="none" stroke={C.elektron} strokeOpacity={0.3} strokeWidth={1} />
              {Array.from({ length: ile[o]! }, (_, i) => {
                const a = (i / ile[o]!) * Math.PI * 2 + o * 0.7 + 0.4;
                return <Elektron key={i} x={cx + Math.cos(a) * R * 0.92} y={cy + Math.sin(a) * R * 0.34} r={5.5} />;
              })}
            </g>
          ))}
        </SvgPart>
        {jadro(4)}
      </>
    );
  }
  if (etap === "bohr") {
    const pow: [string, number, number][] = [
      ["K", 0.36, 2],
      ["L", 0.68, 8],
      ["M", 1, 1],
    ];
    return (
      <>
        <SvgPart id="powloki" anchor={[cx + R * 0.72, cy - R * 0.72]}>
          {pow.map(([lit, r]) => (
            <g key={lit}>
              <circle cx={cx} cy={cy} r={r * R} fill="none" stroke={C.muted} strokeOpacity={0.7} strokeWidth={1.4} />
              <rect x={cx + r * R - 11} y={cy - 11} width={22} height={22} rx={6} fill={C.ink} />
              <text x={cx + r * R} y={cy + 5.5} textAnchor="middle" fontSize={15} fontWeight={700} fill={C.text} fontFamily={FONT}>
                {lit}
              </text>
            </g>
          ))}
        </SvgPart>
        <SvgPart id="elektrony" anchor={[cx - R * 0.74, cy + R * 0.74]}>
          {pow.flatMap(([lit, r, n]) =>
            Array.from({ length: n }, (_, i) => {
              const a = -Math.PI / 2 + (i * 2 * Math.PI) / n + (n === 8 ? Math.PI / 8 : 0);
              return <Elektron key={`${lit}${i}`} x={cx + Math.cos(a) * r * R} y={cy + Math.sin(a) * r * R} r={6} />;
            }),
          )}
        </SvgPart>
        {jadro(8)}
      </>
    );
  }
  return (
    <>
      <SvgPart id="chmura" anchor={[cx + R * 0.72, cy - R * 0.72]}>
        <circle cx={cx} cy={cy} r={R * 1.05} fill="transparent" />
        <g transform={`translate(${cx} ${cy}) scale(${R})`} fill={C.elektron} fillOpacity={0.6}>
          {chmura}
        </g>
      </SvgPart>
      {jadro(6)}
    </>
  );
}

/** Doświadczenie ze złotą folią: jeden atom w powiększeniu, ekran dookoła, seria cząstek α. */
function Folia({ cel, cx, cy, t, tory, start }: { cel: Cel; cx: number; cy: number; t: number; tory: Tor[]; start: boolean }) {
  const licz = [0, 0, 0];
  const lecace: ReactElement[] = [];
  const slady: ReactElement[] = [];
  const trafienia: ReactElement[] = [];
  if (start) {
    const odstep = (CZAS_SERII - CZAS_LOTU) / N;
    for (let i = 0; i < N; i++) {
      const tr = tory[i]!;
      const wiek = t - i * odstep;
      if (wiek < 0) break;
      const idx = (wiek / CZAS_LOTU) * PROBEK_LOTU;
      if (idx >= tr.n - 1) {
        licz[tr.klasa]!++;
        if (tr.kat >= 10) {
          const ex = tr.pts[(tr.n - 1) * 2]!;
          const ey = tr.pts[(tr.n - 1) * 2 + 1]!;
          const k = R_EKRANU / (Math.hypot(ex, ey) || 1);
          trafienia.push(<circle key={i} cx={cx + ex * k} cy={cy + ey * k} r={tr.klasa === 2 ? 5 : 2.4} fill={C.accent} />);
        }
        if (tr.kat > 30) {
          let dd = "";
          for (let j = 0; j < tr.n; j++) dd += `${j ? "L" : "M"}${(cx + tr.pts[j * 2]!).toFixed(1)},${(cy + tr.pts[j * 2 + 1]!).toFixed(1)}`;
          slady.push(<path key={i} d={dd} fill="none" stroke={C.accent} strokeWidth={tr.klasa === 2 ? 2.2 : 1.1} strokeOpacity={tr.klasa === 2 ? 0.95 : 0.5} />);
        }
      } else {
        const [x1, y1] = naTorze(tr, idx);
        const [x0, y0] = naTorze(tr, idx - 4);
        lecace.push(<line key={i} x1={cx + x0} y1={cy + y0} x2={cx + x1} y2={cy + y1} stroke={C.light} strokeWidth={2.2} strokeLinecap="round" />);
      }
    }
  }
  const a10 = (10 * Math.PI) / 180;
  const zx = cx - R_EKRANU - 30;
  return (
    <>
      <SvgPart id="zrodlo" anchor={[zx - 22, cy - R_ATOMU + 14]}>
        <rect x={zx - 34} y={cy - R_ATOMU - 6} width={34} height={2 * R_ATOMU + 12} rx={6} fill="rgba(185,192,230,0.16)" stroke={C.metal} strokeWidth={1.4} />
        <text transform={`translate(${zx - 12} ${cy}) rotate(-90)`} textAnchor="middle" fontSize={15} fontWeight={600} fill={C.text} fontFamily={FONT}>
          źródło cząstek α
        </text>
        {[-0.75, -0.25, 0.25, 0.75].map((f) => (
          <line key={f} x1={zx + 3} y1={cy + f * R_ATOMU} x2={zx + 20} y2={cy + f * R_ATOMU} stroke={C.light} strokeWidth={1.6} strokeOpacity={0.6} strokeDasharray="3 4" />
        ))}
      </SvgPart>
      <SvgPart id="folia" anchor={[cx + 30, cy + R_ATOMU - 6]}>
        <rect x={cx - R_ATOMU} y={cy - R_EKRANU + 4} width={2 * R_ATOMU} height={2 * R_EKRANU - 8} fill={ZLOTO} fillOpacity={0.05} />
        {cel === "thomson" ? (
          <circle cx={cx} cy={cy} r={R_ATOMU} fill={C.proton} fillOpacity={0.2} stroke={C.proton} strokeWidth={1.4} />
        ) : (
          <>
            <circle cx={cx} cy={cy} r={R_ATOMU} fill="rgba(255,255,255,0.015)" stroke={ZLOTO} strokeOpacity={0.6} strokeWidth={1.2} strokeDasharray="3 6" />
            <circle cx={cx} cy={cy} r={3} fill={C.proton} stroke="rgba(255,255,255,0.6)" strokeWidth={0.8} />
          </>
        )}
      </SvgPart>
      <SvgPart id="ekran" anchor={[cx + R_EKRANU * 0.72, cy - R_EKRANU * 0.72]}>
        <circle cx={cx} cy={cy} r={R_EKRANU} fill="none" stroke="transparent" strokeWidth={16} />
        <circle cx={cx} cy={cy} r={R_EKRANU} fill="none" stroke={C.muted} strokeOpacity={0.55} strokeWidth={2} />
        <path
          d={`M${cx + R_EKRANU * Math.cos(a10)},${cy - R_EKRANU * Math.sin(a10)} A${R_EKRANU},${R_EKRANU} 0 0 1 ${cx + R_EKRANU * Math.cos(a10)},${cy + R_EKRANU * Math.sin(a10)}`}
          fill="none"
          stroke={C.light}
          strokeWidth={6}
          strokeLinecap="round"
          strokeOpacity={start ? 0.15 + 0.8 * Math.min(1, licz[0]! / 1700) : 0.12}
        />
        {trafienia}
      </SvgPart>
      <g pointerEvents="none">
        {slady}
        {lecace}
      </g>
      <SvgPart id="licznik" anchor={[cx - R_EKRANU - 40, 398]}>
        {(
          [
            ["prawie prosto", "< 10°", C.light],
            ["odchylone", "10–90°", C.accent],
            ["wstecz", "> 90°", C.accent],
          ] as const
        ).map(([nazwa, zakres, kolor], i) => {
          const x = cx + (i - 1) * 122;
          return (
            <g key={nazwa}>
              <text x={x} y={385} textAnchor="middle" fontSize={15} fill={C.muted} fontFamily={FONT}>
                {nazwa}
              </text>
              <text x={x} y={403} textAnchor="middle" fontSize={13.5} fill={C.dim} fontFamily={FONT}>
                {zakres}
              </text>
              <text x={x} y={429} textAnchor="middle" fontSize={21} fontWeight={700} fill={licz[i] ? kolor : C.dim} fontFamily={FONT}>
                {licz[i]}
              </text>
            </g>
          );
        })}
      </SvgPart>
    </>
  );
}

export default function EwolucjaModeliAtomu() {
  const scene = useScene();
  const etapIn = String(useSceneValue("etap", "dalton"));
  const widok = String(useSceneValue("widok", "atom")) === "folia" ? "folia" : "atom";
  const cel: Cel = String(useSceneValue("cel", "jadro")) === "thomson" ? "thomson" : "jadro";
  const auto = !!useSceneValue("auto", false);
  const gotowe = !!useSceneValue("gotowe", false);
  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const W = viewWidth(size, H, 400, 720);
  const naEkranie = useNaEkranie(svgRef);

  const ei = Math.max(0, ETAPY.findIndex((e) => e.id === etapIn));
  const etap = ETAPY[ei]!;

  const tory = useMemo(() => (widok === "folia" ? seria(cel, N, R_ATOMU, R_EKRANU, D_ZBLIZENIA) : []), [widok, cel]);
  const klucz = `${widok}|${cel}|${scene.step}|${auto}|${gotowe}`;
  const [nr, setNr] = useStanKroku<number>(klucz, () => (auto ? 1 : 0));
  const ruch = scene.motion !== 0 && !gotowe;
  const player = usePlayer(`${klucz}|${nr}`, CZAS_SERII, ruch, naEkranie && nr > 0 && widok === "folia");
  const start = widok === "folia" && (nr > 0 || !ruch);
  const koniec = start && !player.running && !player.paused && player.t >= CZAS_SERII;

  const x0 = 44;
  const dx = (W - 2 * x0) / (ETAPY.length - 1);
  const cx = widok === "folia" ? W / 2 + 22 : W / 2;
  const cy = widok === "folia" ? 240 : 232;

  const guzik = player.running ? "⏸ pauza" : player.paused ? "▶ dalej" : koniec ? "↺ od nowa" : "▶ strzelaj";
  const opis = player.running ? "Pauza" : player.paused ? "Dalej" : koniec ? "Od nowa" : "Strzelaj";

  return (
    <SvgStage
      ref={svgRef}
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label={widok === "folia" ? `Doświadczenie ze złotą folią: atom ${cel === "thomson" ? "według modelu Thomsona" : "z jądrem"}.` : `Model atomu: ${etap.nazwa}, ${etap.rok} – ${etap.opis}.`}
    >
      <style>{STYL_GUZIKA}</style>

      <SvgPart id="os-czasu" anchor={[x0 - 22, 48]}>
        <line x1={x0} y1={24} x2={W - x0} y2={24} stroke={C.line} strokeWidth={3} />
        <line x1={x0} y1={24} x2={x0 + ei * dx} y2={24} stroke={C.accent} strokeOpacity={0.6} strokeWidth={3} />
        {ETAPY.map((e, i) => {
          const on = i === ei;
          return (
            <g
              key={e.id}
              className="jg-btn"
              role="button"
              tabIndex={0}
              aria-label={`${e.nazwa}, ${e.rok}`}
              onClick={(ev) => {
                ev.stopPropagation();
                if (!on) scene.setValue("etap", e.id);
              }}
              onKeyDown={(ev) => {
                if (ev.key === "Enter" || ev.key === " ") {
                  ev.preventDefault();
                  if (!on) scene.setValue("etap", e.id);
                }
              }}
            >
              <rect x={x0 + i * dx - 32} y={2} width={64} height={54} fill="transparent" stroke="none" />
              <circle cx={x0 + i * dx} cy={24} r={on ? 11 : 8} fill={on ? C.accent : i < ei ? "#7d9440" : C.ink} stroke={on ? C.accent : C.muted} strokeWidth={1.6} />
              <text x={x0 + i * dx} y={52} textAnchor="middle" fontSize={15} fontWeight={on ? 700 : 500} fill={on ? C.text : C.muted} fontFamily={FONT} pointerEvents="none">
                {e.rok}
              </text>
            </g>
          );
        })}
      </SvgPart>

      <text x={W / 2} y={80} textAnchor="middle" fontSize={FS + 1} fontWeight={700} fill={C.text} fontFamily={FONT}>
        {widok === "folia" ? (cel === "thomson" ? "Folia z atomów Thomsona – przewidywanie" : "Folia z atomów z jądrem") : `${etap.nazwa} (${etap.rok})`}
      </text>
      {widok === "atom" && (
        <text x={W / 2} y={102} textAnchor="middle" fontSize={FS - 1} fill={C.muted} fontFamily={FONT}>
          {etap.opis}
        </text>
      )}

      {widok === "atom" ? (
        <>
          <Portret etap={etap.id} cx={cx} cy={cy + 8} R={112} />
          <SvgPart id="anomalia" anchor={[26, 404]}>
            <text x={W / 2} y={394} textAnchor="middle" fontSize={15} fill={C.muted} fontFamily={FONT}>
              Co wymusiło ten model?
            </text>
            <text x={W / 2} y={420} textAnchor="middle" fontSize={FS} fontWeight={600} fill={C.accent} fontFamily={FONT}>
              {etap.skad}
            </text>
          </SvgPart>
        </>
      ) : (
        <>
          <Folia cel={cel} cx={cx} cy={cy} t={player.t} tory={tory} start={start} />
          <Guzik
            x={8}
            y={90}
            w={128}
            h={42}
            label={guzik}
            opis={opis}
            fs={16}
            onClick={() => {
              if (player.running || player.paused) player.toggle();
              else setNr(nr + 1);
            }}
          />
        </>
      )}
    </SvgStage>
  );
}
