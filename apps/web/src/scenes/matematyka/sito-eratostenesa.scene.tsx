/**
 * Sito Eratostenesa (SVG).
 *
 * Tablica liczb od 1 do 50 albo do 100. Klikamy podświetloną liczbę: najpierw odkładamy 1 (ani pierwsza, ani złożona),
 * potem zakreślamy 2 i jej większe wielokrotności wypadają – żabka skacze co 2 i skreśla, gdzie wyląduje. Potem 3, 5, 7.
 * Po siódemce koniec: następna wolna to 11, a 11 · 11 = 121 leży poza tablicą, więc wszystko, co zostało, jest pierwsze.
 * Licznik pokazuje, ile liczb pierwszych, ile skreślonych i ile jeszcze nie wiadomo.
 *
 * Elementy (id → YAML `parts`): jedynka, nastepna, pierwsze, skreslone, skoki, licznik, przebierancy.
 * Stan: do (50 | 100), etap (0 – nic, 1 – jedynka odłożona, 2 – po dwójce, 3 – po trójce, 4 – po piątce,
 * 5 – po siódemce, 6 – reszta zakreślona jako pierwsze), zaznacz (lista liczb obwiedzionych na różowo,
 * np. „przebierańcy” [51, 57, 87, 91]).
 */
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { P, useElementSize, viewWidth } from "./plansza";
import { KOLOR_A, T, clampInt } from "./prostokaty-dzielnikow-wspolne";

const H = 480;
const SITO = [2, 3, 5, 7];

type Stan = "zwykla" | "jedynka" | "pierwsza" | "skreslona";

export default function SitoEratostenesa() {
  const scene = useScene();
  const N = Number(useSceneValue("do", 100)) === 50 ? 50 : 100;
  const e = clampInt(useSceneValue("etap", 0), 0, 6, 0);
  const zaznaczRaw = useSceneValue<unknown>("zaznacz", []);
  const zaznacz = new Set((Array.isArray(zaznaczRaw) ? zaznaczRaw : []).map(Number).filter((v) => v >= 1 && v <= N));
  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const W = viewWidth(size, H, 400, 900);
  const narrow = W < 560;

  const sieved = SITO.slice(0, Math.max(0, Math.min(4, e - 1)));
  const biezaca = e >= 2 && e <= 5 ? SITO[e - 2]! : null;

  /** Stan liczby po bieżącym etapie oraz liczba pierwsza, która ją skreśliła. */
  const stan = (m: number): { s: Stan; przez?: number } => {
    if (m === 1) return { s: e >= 1 ? "jedynka" : "zwykla" };
    if (sieved.includes(m)) return { s: "pierwsza" };
    const p = sieved.find((q) => m % q === 0 && m > q);
    if (p) return { s: "skreslona", przez: p };
    return { s: e >= 6 ? "pierwsza" : "zwykla" };
  };
  const all = Array.from({ length: N }, (_, i) => i + 1);
  const stany = all.map(stan);
  const ilePierwszych = stany.filter((s) => s.s === "pierwsza").length;
  const ileSkreslonych = stany.filter((s) => s.s === "skreslona").length;
  const ileNiewiadomo = stany.filter((s) => s.s === "zwykla").length - (e === 0 ? 1 : 0);
  const nastepna = e === 0 ? 1 : e <= 4 ? SITO[e - 1]! : null;

  /* siatka */
  const rows = N / 10;
  const top = 56;
  const bottom = 62;
  const cell = Math.min((W - 32) / 10, (H - top - bottom) / rows, 60);
  const gx = (W - cell * 10) / 2;
  const gy = top + (H - top - bottom - cell * rows) / 2;
  const pos = (m: number) => ({ x: gx + ((m - 1) % 10) * cell, y: gy + Math.floor((m - 1) / 10) * cell });
  const ctr = (m: number) => {
    const p = pos(m);
    return { x: p.x + cell / 2, y: p.y + cell / 2 };
  };
  const fs = Math.max(14, cell * 0.52);

  /* skoki bieżącej liczby pierwszej */
  const skoki: { from: number; to: number; nowa: boolean }[] = [];
  if (biezaca) for (let m = biezaca; m + biezaca <= N; m += biezaca) skoki.push({ from: m, to: m + biezaca, nowa: stan(m + biezaca).przez === biezaca });
  const dt = Math.min(0.14, 2.4 / Math.max(1, skoki.length));
  const opoznienie = new Map(skoki.map((s, i) => [s.to, i * dt + 0.18]));
  const nowe = skoki.filter((s) => s.nowa).map((s) => s.to);

  /* klik: następny etap */
  const klik = (m: number) => {
    if (e === 0 && m === 1) scene.setValue("etap", 1);
    else if (nastepna !== null && m === nastepna) scene.setValue("etap", e + 1);
    else if (e === 5 && stan(m).s === "zwykla" && m > 1) scene.setValue("etap", 6);
  };
  const klikalna = (m: number) => (e === 0 && m === 1) || (nastepna !== null && m === nastepna) || (e === 5 && m > 1 && stan(m).s === "zwykla");

  /* który element jest wybrany – sami przygaszamy resztę tablicy */
  const sel = scene.active ?? scene.focus;
  const nalezy = (m: number, st: Stan): boolean => {
    switch (sel) {
      case "jedynka":
        return m === 1;
      case "nastepna":
        return m === nastepna || (e === 5 && st === "zwykla" && m > 1);
      case "pierwsze":
        return st === "pierwsza";
      case "skreslone":
        return st === "skreslona";
      case "skoki":
        return biezaca !== null && m % biezaca === 0;
      case "przebierancy":
        return zaznacz.has(m);
      default:
        return true;
    }
  };

  /* opis */
  let instrukcja: string;
  if (e === 0) instrukcja = "Kliknij 1 – od niej zaczynamy";
  else if (e === 1) instrukcja = "1 odkładamy na bok. Kliknij 2";
  else if (e <= 5) {
    const p = biezaca!;
    const pokaz = nowe.slice(0, narrow ? 4 : 6).join(", ");
    instrukcja = nowe.length ? `${p} zostaje – wypadają ${pokaz}${nowe.length > (narrow ? 4 : 6) ? ", …" : ""}` : `${p} zostaje – nic nowego nie wypada`;
  } else instrukcja = `Zostały same liczby pierwsze: ${ilePierwszych}`;
  let dalej: string;
  if (e === 0) dalej = "jedynka ma tylko jeden dzielnik";
  else if (e === 1) dalej = "jedynka: ani pierwsza, ani złożona";
  else if (e <= 4) dalej = `teraz kliknij ${nastepna}`;
  else if (e === 5) dalej = `11 · 11 = 121 > ${N}: kliknij dowolną wolną liczbę`;
  else dalej = `każda złożona do ${N} miała dzielnik 2, 3, 5 albo 7`;

  return (
    <SvgStage ref={svgRef} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Sito Eratostenesa do ${N}: ${instrukcja}`}>
      <style>{`
        .se-cross { stroke-dasharray: 1; animation: se-draw .25s ease-out both; }
        .se-hop { stroke-dasharray: 1; animation: se-draw .22s ease-out both; }
        @keyframes se-draw { from { stroke-dashoffset: 1; } to { stroke-dashoffset: 0; } }
        .se-cell { transition: opacity .3s; }
        @media (prefers-reduced-motion: reduce) { .se-cross, .se-hop { animation: none; } }
      `}</style>

      <T x={W / 2} y={26} fs={narrow ? 19 : 20} weight={700} fill={e >= 6 ? KOLOR_A : P.text}>
        {instrukcja}
      </T>
      <T x={W / 2} y={47} fs={15} fill={P.muted}>
        {dalej}
      </T>

      {/* tablica */}
      {all.map((m, i) => {
        const { s, przez } = stany[i]!;
        const { x, y } = pos(m);
        const nast = klikalna(m);
        const dim = sel ? !nalezy(m, s) : false;
        const nowa = przez !== undefined && przez === biezaca;
        const fill = s === "pierwsza" ? KOLOR_A : nast ? P.accent : "#ffffff";
        const fillOp = s === "pierwsza" ? 0.16 : nast ? 0.16 : s === "skreslona" ? 0.015 : 0.045;
        return (
          <g
            key={m}
            className="se-cell"
            opacity={dim ? 0.22 : 1}
            style={{ cursor: nast ? "pointer" : "default" }}
            onClick={(ev) => {
              if (!nast) return;
              ev.stopPropagation();
              klik(m);
            }}
            role={nast ? "button" : undefined}
            aria-label={nast ? `Kliknij ${m}` : undefined}
          >
            <rect
              x={x + 2}
              y={y + 2}
              width={cell - 4}
              height={cell - 4}
              rx={Math.min(8, cell * 0.18)}
              fill={fill}
              fillOpacity={fillOp}
              stroke={nast ? P.accent : s === "pierwsza" ? KOLOR_A : s === "jedynka" ? P.muted : P.faint}
              strokeOpacity={s === "skreslona" ? 0.4 : 1}
              strokeWidth={nast ? 3 : s === "pierwsza" ? 1.6 : 1}
              strokeDasharray={s === "jedynka" ? "4 3" : undefined}
            />
            {s === "pierwsza" && <circle cx={x + cell / 2} cy={y + cell / 2} r={cell * 0.36} fill="none" stroke={KOLOR_A} strokeWidth={2} pointerEvents="none" />}
            <T x={x + cell / 2} y={y + cell / 2 + fs * 0.36} fs={fs} weight={s === "pierwsza" || nast ? 700 : 500} fill={s === "pierwsza" ? KOLOR_A : nast ? P.accent : s === "skreslona" || s === "jedynka" ? P.dim : P.text}>
              {m}
            </T>
            {s === "skreslona" && (
              <line
                key={nowa ? `n${e}` : "s"}
                className={nowa ? "se-cross" : undefined}
                pathLength={1}
                style={nowa ? { animationDelay: `${opoznienie.get(m) ?? 0}s` } : undefined}
                x1={x + cell * 0.22}
                y1={y + cell * 0.78}
                x2={x + cell * 0.78}
                y2={y + cell * 0.22}
                stroke={nowa ? P.accent : P.muted}
                strokeOpacity={nowa ? 0.95 : 0.7}
                strokeWidth={2}
                strokeLinecap="round"
                pointerEvents="none"
              />
            )}
            {zaznacz.has(m) && <rect x={x + 0.5} y={y + 0.5} width={cell - 1} height={cell - 1} rx={Math.min(9, cell * 0.2)} fill="none" stroke={P.warn} strokeWidth={2.5} pointerEvents="none" />}
          </g>
        );
      })}

      {/* skoki bieżącej liczby pierwszej */}
      <g key={`h${e}-${N}`} pointerEvents="none" opacity={sel && sel !== "skoki" ? 0.15 : 1}>
        {skoki.map((s, i) => {
          const a = ctr(s.from);
          const b = ctr(s.to);
          const lift = Math.min(cell * 0.9, 10 + Math.hypot(b.x - a.x, b.y - a.y) * 0.25);
          const mx = (a.x + b.x) / 2;
          const my = Math.min(a.y, b.y) - lift;
          return (
            <path
              key={s.to}
              className="se-hop"
              pathLength={1}
              style={{ animationDelay: `${i * dt}s` }}
              d={`M${a.x},${a.y - cell * 0.2} Q${mx},${my} ${b.x},${b.y - cell * 0.2}`}
              fill="none"
              stroke={P.accent}
              strokeOpacity={0.55}
              strokeWidth={1.6}
            />
          );
        })}
      </g>

      {/* elementy do odkrywania: tylko znaczniki – samą tablicę przygasza scena */}
      <SvgPart id="jedynka" anchor={[pos(1).x + 4, pos(1).y + 4]}>
        <rect x={pos(1).x} y={pos(1).y} width={1} height={1} fill="transparent" />
      </SvgPart>
      <SvgPart id="nastepna" anchor={[pos(nastepna ?? 11).x + cell - 4, pos(nastepna ?? 11).y + 4]}>
        <rect x={0} y={0} width={1} height={1} fill="transparent" />
      </SvgPart>
      <SvgPart id="pierwsze" anchor={[pos(3).x + cell - 4, pos(3).y + 4]}>
        <rect x={0} y={0} width={1} height={1} fill="transparent" />
      </SvgPart>
      <SvgPart id="skreslone" anchor={[pos(49).x + cell - 4, pos(49).y + 4]}>
        <rect x={0} y={0} width={1} height={1} fill="transparent" />
      </SvgPart>
      <SvgPart id="skoki" anchor={[pos(6).x + cell / 2, pos(6).y - 2]}>
        <rect x={0} y={0} width={1} height={1} fill="transparent" />
      </SvgPart>
      {zaznacz.size > 0 && (
        <SvgPart id="przebierancy" anchor={[pos(Math.min(...zaznacz)).x + cell - 4, pos(Math.min(...zaznacz)).y + 4]}>
          <rect x={0} y={0} width={1} height={1} fill="transparent" />
        </SvgPart>
      )}

      {/* licznik */}
      <SvgPart id="licznik" anchor={[W - 22, H - 40]}>
        <g>
          <T x={W / 2} y={H - 34} fs={17} weight={600} fill={P.text}>
            <tspan fill={KOLOR_A}>{`pierwsze: ${ilePierwszych}`}</tspan>
            <tspan fill={P.muted}>{` · skreślone: ${ileSkreslonych}`}</tspan>
            <tspan fill={P.text}>{` · niezbadane: ${Math.max(0, ileNiewiadomo)}`}</tspan>
          </T>
          <T x={W / 2} y={H - 10} fs={15} fill={P.muted}>
            {e >= 1 ? "1 – osobno: ani pierwsza, ani złożona" : `liczby od 1 do ${N}`}
          </T>
        </g>
      </SvgPart>
    </SvgStage>
  );
}
