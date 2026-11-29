/**
 * Kryształ jonowy (sól NaCl) obok kryształu molekularnego (lód H₂O) – scena SVG.
 *
 * Panel jonowy ma dwa widoki:
 *  • "warstwa" – jedna warstwa sieci (szachownica Na⁺ / Cl⁻, promienie jonów w proporcji 0,10 : 0,18 nm). Suwak
 *    „uderzenie” przesuwa dwie górne warstwy o jedno miejsce (pół komórki sieci): + staje nad +, − nad −,
 *    pojawia się odpychanie i kryształ pęka wzdłuż równej płaszczyzny;
 *  • "siec" – wycinek przestrzenny w rzucie ukośnym (kulki pomniejszone, pręciki = kierunki przyciągania):
 *    3 × 3 × 3 z jonem Na⁺ w środku i jego 6 sąsiadami albo 2 × 2 × 2 (4 Na⁺ + 4 Cl⁻, 12 łączników).
 * Panel molekularny: plaster lodu – całe cząsteczki H₂O (mocne wiązania O–H: kreski) trzymane słabymi
 * oddziaływaniami (linie kropkowane). Suwak temperatury: lód topi się w 0 °C, wrze w 100 °C (cząsteczki zostają całe),
 * sieć soli puszcza dopiero w 801 °C.
 *
 * Elementy (`parts`): "kation", "anion", "plaszczyzna" (granica przesuniętych warstw: odpychanie i pęknięcie),
 * "mlotek", "czasteczka-wody", "oddzialywania" (słabe, między cząsteczkami), "termometr".
 *
 * Klucze stanu (`controls` / `state` / `params`):
 *   panel       – "oba" | "jonowy" | "molekularny" (na wąskim ekranie „oba” = zakładki w scenie)
 *   zakladka    – "jonowy" | "molekularny": która zakładka jest otwarta na wąskim ekranie przy panel = oba
 *   widok       – "warstwa" | "siec"
 *   uderzenie   – 0–100 (%): 0–50 przesunięcie warstwy o jedno miejsce, 50–100 rozsuwanie pękniętych części
 *   temperatura – °C (−20 … 900)
 *   rozmiar     – 2 | 3 (widok "siec")
 *   sasiedzi    – true: wyróżnij środkowy Na⁺ i jego 6 sąsiadów (rozmiar 3)
 *   blad        – true: górna warstwa wycinka 2 × 2 × 2 ułożona tak samo jak dolna (+ nad +, − nad −)
 */
import { useEffect, useMemo, useState, type ReactElement } from "react";
import { SvgPart, SvgStage, seeded, useScene, useSceneValue } from "../kit";
import { useStageAspect } from "../biologia/svg-wspolne";
import { Atom, C, FONT, clamp, kolorPierwiastka } from "./svg-wspolne";

const PW = 470;
const PH = 440;
const FS = 18;
const T_SOL = 801; // temperatura topnienia NaCl (°C)

const temp = (t: number) => `${t < 0 ? "−" : ""}${Math.abs(t)} °C`;

function Naglowek({ tytul, stan, part }: { tytul: string; stan: string; part?: boolean }) {
  const linia = (
    <text x={16} y={58} fontSize={FS} fill={C.muted} fontFamily={FONT}>
      {stan}
    </text>
  );
  return (
    <>
      <rect x={2} y={2} width={PW - 4} height={PH - 4} rx={18} fill={C.panel} stroke={C.line} />
      <text x={16} y={32} fontSize={FS + 2} fontWeight={700} fill={C.text} fontFamily={FONT}>
        {tytul}
      </text>
      {part ? <SvgPart id="termometr">{linia}</SvgPart> : linia}
    </>
  );
}

function Podpis({ a, b, mocny = false }: { a: string; b: string; mocny?: boolean }) {
  return (
    <>
      <text x={16} y={PH - 46} fontSize={FS} fill={C.text} fontFamily={FONT}>
        {a}
      </text>
      <text x={16} y={PH - 20} fontSize={FS} fontWeight={mocny ? 700 : 400} fill={mocny ? C.accent : C.muted} fontFamily={FONT}>
        {b}
      </text>
    </>
  );
}

/** Jon z sieci jako element do odkrywania: Na⁺ → "kation", Cl⁻ → "anion". */
function Jon({ na, x, y, r, anchor, wyroznij, opacity }: { na: boolean; x: number; y: number; r: number; anchor?: boolean; wyroznij?: boolean; opacity?: number }) {
  return (
    <SvgPart id={na ? "kation" : "anion"} anchor={anchor ? [x, y] : undefined}>
      <Atom x={x} y={y} el={na ? "Na" : "Cl"} r={r} ladunek={na ? 1 : -1} wyroznij={wyroznij} opacity={opacity} />
    </SvgPart>
  );
}

// ───────────────────────── panel jonowy: jedna warstwa + młotek ─────────────────────────

const KOL = 5;
const WIER = 4;
const D = 56; // odległość sąsiednich jonów na rysunku
// promienie jonów: Na⁺ 0,10 nm, Cl⁻ 0,18 nm; suma = odległość sąsiadów (jony się stykają), lekko pomniejszone
const R_NA = (0.1 / 0.28) * D * 0.9;
const R_CL = (0.18 / 0.28) * D * 0.9;
const X0 = 94;
const Y0 = 134;

function Warstwa({ u, T, anim }: { u: number; T: number; anim: boolean }) {
  const stopiona = T >= T_SOL;
  const uu = stopiona ? 0 : u;
  const przes = clamp(uu / 50, 0, 1) * D;
  const szpara = clamp((uu - 50) / 50, 0, 1) * 34;
  const obok = uu >= 50;
  const rozrzut = useMemo(() => {
    const rnd = seeded(7);
    return Array.from({ length: KOL * WIER }, () => [(rnd() - 0.5) * D * 0.55, (rnd() - 0.5) * D * 0.55] as const);
  }, []);
  const tr = anim ? "transform .55s cubic-bezier(.3,.7,.2,1)" : "none";
  const rzad = (r: number) =>
    Array.from({ length: KOL }, (_, c) => {
      const na = (r + c) % 2 === 0;
      const o = stopiona ? rozrzut[r * KOL + c]! : ([0, 0] as const);
      return (
        <g key={`${r}-${c}`} style={{ transform: `translate(${o[0]}px, ${o[1]}px)`, transition: tr }}>
          <Jon na={na} x={X0 + c * D} y={Y0 + r * D} r={na ? R_NA : R_CL} anchor={r === 3 && c === (na ? 1 : 2)} />
        </g>
      );
    });
  const yGr = Y0 + 1.5 * D; // granica między warstwą przesuwaną a nieruchomą
  const xm = X0 - R_CL - 26 + przes * (26 / D + 1);
  return (
    <>
      <Naglowek tytul="Kryształ jonowy – sól NaCl" stan={`${temp(T)} · ${stopiona ? "stopiona sól (ciecz)" : `kryształ, topi się w ${T_SOL} °C`}`} />
      <g>{rzad(2)}{rzad(3)}</g>
      <g style={{ transform: `translate(${przes}px, ${-szpara}px)`, transition: tr }}>
        {rzad(0)}
        {rzad(1)}
      </g>
      {!stopiona && uu > 0 && (
        <SvgPart id="plaszczyzna" anchor={[X0 + KOL * D + 8, yGr - szpara / 2]}>
          <line x1={X0 - R_CL - 6} y1={yGr - szpara / 2} x2={X0 + (KOL - 1) * D + D + R_CL + 6} y2={yGr - szpara / 2} stroke={obok ? C.hot : C.dim} strokeWidth={2} strokeDasharray="7 7" />
          {obok &&
            Array.from({ length: KOL - 1 }, (_, c) => {
              const x = X0 + (c + 1) * D;
              const g = 9 + szpara / 2;
              const y = yGr - szpara / 2;
              return (
                <g key={c} fill="none" stroke={C.hot} strokeWidth={3.2} strokeLinecap="round" strokeLinejoin="round">
                  <path d={`M${x - 8},${y - g + 8} L${x},${y - g} L${x + 8},${y - g + 8}`} />
                  <path d={`M${x - 8},${y + g - 8} L${x},${y + g} L${x + 8},${y + g - 8}`} />
                </g>
              );
            })}
        </SvgPart>
      )}
      {!stopiona && (
        <g style={{ transform: `translate(${xm - 30}px, 0px)`, transition: tr }}>
          <SvgPart id="mlotek" anchor={[15, Y0 + 0.5 * D]}>
            <rect x={11} y={72} width={9} height={40} rx={4} fill={C.copper} />
            <rect x={0} y={Y0 - 26} width={30} height={D + 52} rx={6} fill={C.metal} stroke="rgba(13,12,24,0.5)" strokeWidth={1.5} />
            <rect x={24} y={Y0 - 26} width={6} height={D + 52} rx={3} fill="rgba(13,12,24,0.25)" />
          </SvgPart>
        </g>
      )}
      {stopiona ? (
        <Podpis a="Sieć puściła: jony przesuwają się swobodnie." b="To nadal jony Na⁺ i Cl⁻ w stosunku 1 : 1." />
      ) : uu === 0 ? (
        <Podpis a="Każdy + ma obok same −: silne przyciąganie." b={`Na⁺ : Cl⁻ = ${(KOL * WIER) / 2} : ${(KOL * WIER) / 2} = 1 : 1`} mocny />
      ) : !obok ? (
        <Podpis a="Uderzenie przesuwa górne warstwy w bok…" b="…o jedno miejsce na szachownicy." />
      ) : (
        <Podpis a="+ nad +, − nad −: jony się odpychają." b={szpara > 4 ? "Kryształ pęka wzdłuż równej płaszczyzny." : "Na granicy warstw nic już nie trzyma."} mocny={szpara > 4} />
      )}
    </>
  );
}

// ───────────────────────── panel jonowy: wycinek przestrzenny ─────────────────────────

function Siec({ n, sasiedzi, blad, T }: { n: 2 | 3; sasiedzi: boolean; blad: boolean; T: number }) {
  const d = n === 3 ? 88 : 128;
  const gx = 0.5 * d;
  const gy = 0.32 * d;
  const w = (n - 1) * (d + gx);
  const h = (n - 1) * (d + gy);
  const x0 = (PW - w) / 2;
  const y0 = 78 + (270 - h) / 2 + h;
  const P = (ix: number, iy: number, iz: number) => ({ x: x0 + ix * d + iz * gx, y: y0 - iy * d - iz * gy });
  const zle = blad && n === 2;
  const czyNa = (ix: number, iy: number, iz: number) => (zle ? (ix + iz) % 2 === 0 : (ix + iy + iz) % 2 === (n === 3 ? 1 : 0));
  const wysr = sasiedzi && n === 3;
  const blisko = (ix: number, iy: number, iz: number) => Math.abs(ix - 1) + Math.abs(iy - 1) + Math.abs(iz - 1);
  const els: ReactElement[] = [];
  for (let iz = n - 1; iz >= 0; iz--) {
    const sk = 1 - 0.07 * iz;
    // pręciki tej warstwy głębi i pręciki łączące ją z warstwą bliższą
    for (let iy = 0; iy < n; iy++)
      for (let ix = 0; ix < n; ix++) {
        const a = P(ix, iy, iz);
        const sas: [number, number, number][] = [
          [ix + 1, iy, iz],
          [ix, iy + 1, iz],
          [ix, iy, iz - 1],
        ];
        sas.forEach(([jx, jy, jz]) => {
          if (jx >= n || jy >= n || jz < 0) return;
          const b = P(jx, jy, jz);
          const odSrodka = wysr && (blisko(ix, iy, iz) === 0 || blisko(jx, jy, jz) === 0);
          const pion = jy !== iy;
          const odp = zle && pion;
          els.push(
            <line
              key={`l${ix}${iy}${iz}-${jx}${jy}${jz}`}
              x1={a.x}
              y1={a.y}
              x2={b.x}
              y2={b.y}
              stroke={odp ? C.hot : odSrodka ? C.accent : "rgba(235,238,255,0.5)"}
              strokeWidth={odSrodka ? 4.5 : 3}
              strokeDasharray={odp ? "3 8" : undefined}
              strokeLinecap="round"
              opacity={wysr && !odSrodka ? 0.25 : sk}
            />,
          );
        });
      }
    for (let iy = 0; iy < n; iy++)
      for (let ix = 0; ix < n; ix++) {
        const na = czyNa(ix, iy, iz);
        const p = P(ix, iy, iz);
        const b = blisko(ix, iy, iz);
        els.push(
          <Jon
            key={`j${ix}${iy}${iz}`}
            na={na}
            x={p.x}
            y={p.y}
            r={(na ? 0.15 : 0.26) * d * sk}
            anchor={iz === 0 && iy === 0 && ix === (na === (n === 2) ? 0 : 1)}
            wyroznij={wysr && b === 0}
            opacity={wysr && b > 1 ? 0.28 : 1}
          />,
        );
      }
  }
  return (
    <>
      <Naglowek tytul="Kryształ jonowy – sól NaCl" stan={`${temp(T)} · wycinek sieci ${n} × ${n} × ${n}`} />
      {els}
      {zle ? (
        <Podpis a="Góra ułożona jak dół: + nad +, − nad −." b="Jednakowe ładunki się odpychają." mocny />
      ) : n === 2 ? (
        <Podpis a="4 jony Na⁺, 4 jony Cl⁻ i 12 łączników." b="Na⁺ : Cl⁻ = 4 : 4 = 1 : 1" mocny />
      ) : wysr ? (
        <Podpis a="Jeden Na⁺ ma 6 najbliższych sąsiadów Cl⁻." b="Żadna para nie jest osobną cząsteczką." mocny />
      ) : (
        <Podpis a="Jony stoją na przemian w trzech kierunkach." b="To wycinek – sieć ciągnie się dalej." />
      )}
    </>
  );
}

// ───────────────────────── panel molekularny: lód ─────────────────────────

const A = 58; // odległość O…O sąsiednich cząsteczek na rysunku (w lodzie ok. 0,276 nm)
const L_OH = 23; // wiązanie O–H (ok. 0,096 nm) w tej samej skali, lekko wydłużone dla czytelności
const KAT = 104.5;
const rad = (s: number) => (s * Math.PI) / 180;

type Woda = { x: number; y: number; rot: number; typ: "A" | "B"; rzad: number };

function siatkaLodu(): Woda[] {
  const out: Woda[] = [];
  const sx = Math.sqrt(3) * A;
  for (let j = 0; j < 3; j++)
    for (let i = 0; i < 4; i++) {
      const x = 52 + sx * i + (j % 2) * (sx / 2);
      const y = 108 + 1.5 * A * j;
      out.push({ x, y, rot: 0, typ: "A", rzad: j });
      out.push({ x, y: y + A, rot: KAT / 2, typ: "B", rzad: j });
    }
  return out;
}

/** położenia atomów H cząsteczki (O w środku układu) po obrocie o `rot` stopni */
function wodory(rot: number) {
  return [-KAT / 2, KAT / 2].map((k) => {
    const a = rad(k + rot);
    return [L_OH * Math.sin(a), -L_OH * Math.cos(a)] as const;
  });
}

function Lod({ T, anim }: { T: number; anim: boolean }) {
  const mol = useMemo(siatkaLodu, []);
  const los = useMemo(() => {
    const rnd = seeded(23);
    return mol.map(() => ({ dx: rnd() - 0.5, dy: rnd() - 0.5, rot: (rnd() - 0.5) * 300, gx: 40 + rnd() * (PW - 80), gy: 95 + rnd() * 250, rot2: (rnd() - 0.5) * 720 }));
  }, [mol]);
  const stan = T < 0 ? "lod" : T < 100 ? "ciecz" : "para";
  const tr = anim ? "transform .9s cubic-bezier(.3,.7,.2,1), opacity .6s" : "none";
  const kO = kolorPierwiastka("O");
  const kH = kolorPierwiastka("H");
  const h0 = wodory(0);
  return (
    <>
      <Naglowek part tytul="Kryształ molekularny – lód H₂O" stan={`${temp(T)} · ${stan === "lod" ? "lód, topi się w 0 °C" : stan === "ciecz" ? "ciekła woda" : "para wodna"}`} />
      <SvgPart id="oddzialywania" anchor={[52 + Math.sqrt(3) * A * 1.25, 108 + A * 1.72]}>
        <g style={{ opacity: stan === "lod" ? 1 : 0, transition: anim ? "opacity .4s" : "none" }}>
          {mol.map((m, i) => {
            // A oddaje dwa wodory cząsteczkom B z rzędu wyżej, B – jeden cząsteczce A nad sobą
            const cele =
              m.typ === "A"
                ? m.rzad === 0
                  ? []
                  : [
                      [m.x - (Math.sqrt(3) * A) / 2, m.y - A / 2],
                      [m.x + (Math.sqrt(3) * A) / 2, m.y - A / 2],
                    ]
                : [[m.x, m.y - A]];
            const hs = wodory(m.rot);
            return cele.map((c, k) => {
              const hx = m.x + hs[k]![0];
              const hy = m.y + hs[k]![1];
              const ma = mol.some((o) => Math.abs(o.x - c[0]!) < 2 && Math.abs(o.y - c[1]!) < 2);
              if (!ma) return null;
              return <line key={`${i}-${k}`} x1={hx} y1={hy} x2={c[0]} y2={c[1]} stroke={C.cold} strokeWidth={2.4} strokeDasharray="1 7" strokeLinecap="round" />;
            });
          })}
        </g>
      </SvgPart>
      <SvgPart id="czasteczka-wody" anchor={[mol[10]!.x + 18, mol[10]!.y + 16]}>
        {mol.map((m, i) => {
          const l = los[i]!;
          const x = stan === "lod" ? m.x : stan === "ciecz" ? clamp(m.x + l.dx * A * 0.8, 34, PW - 34) : l.gx;
          const y = stan === "lod" ? m.y : stan === "ciecz" ? clamp(m.y + 14 + l.dy * A * 0.7, 96, 350) : l.gy;
          const rot = stan === "lod" ? m.rot : stan === "ciecz" ? m.rot + l.rot : m.rot + l.rot2;
          const widac = stan !== "para" || i % 3 === 0;
          return (
            <g key={i} style={{ transform: `translate(${x}px, ${y}px) rotate(${rot}deg)`, opacity: widac ? 1 : 0, transition: tr }}>
              {h0.map((h, k) => (
                <line key={k} x1={0} y1={0} x2={h[0]} y2={h[1]} stroke="rgba(235,238,255,0.8)" strokeWidth={5} strokeLinecap="round" />
              ))}
              {h0.map((h, k) => (
                <circle key={`h${k}`} cx={h[0]} cy={h[1]} r={6.5} fill={kH} stroke="rgba(13,12,24,0.5)" strokeWidth={1} />
              ))}
              <circle r={10.5} fill={kO} stroke="rgba(13,12,24,0.5)" strokeWidth={1} />
            </g>
          );
        })}
      </SvgPart>
      {stan === "lod" ? (
        <Podpis a="Kreska: mocne wiązanie wewnątrz cząsteczki." b="Kropki: słabe oddziaływanie między cząsteczkami." />
      ) : stan === "ciecz" ? (
        <Podpis a="Słabe oddziaływania puściły – lód się stopił." b="Każda cząsteczka H₂O jest nadal cała." mocny />
      ) : (
        <Podpis a="Cząsteczki rozbiegły się daleko od siebie." b="Nadal całe H₂O – wiązania O–H nie pękły." mocny />
      )}
    </>
  );
}

// ───────────────────────── scena ─────────────────────────

export default function KrysztalJonowyVsMolekularny() {
  const scene = useScene();
  const panelRaw = String(useSceneValue<string>("panel", "oba"));
  const panel = panelRaw === "jonowy" || panelRaw === "molekularny" ? panelRaw : "oba";
  const widok = String(useSceneValue<string>("widok", "warstwa")) === "siec" ? "siec" : "warstwa";
  const u = clamp(Number(useSceneValue<number>("uderzenie", 0)) || 0, 0, 100);
  const T = Math.round(clamp(Number(useSceneValue<number>("temperatura", -10)) || 0, -273, 2000));
  const n = Number(useSceneValue<number>("rozmiar", 3)) === 2 ? 2 : 3;
  const sasiedzi = !!useSceneValue("sasiedzi", false);
  const blad = !!useSceneValue("blad", false);
  const zakl = String(useSceneValue<string>("zakladka", "jonowy")) === "molekularny" ? "molekularny" : "jonowy";
  const { ref, aspect } = useStageAspect<SVGSVGElement>();
  const wide = aspect >= 1.45;
  const anim = scene.motion > 0;

  // wąski ekran + oba panele: zakładki w scenie (krok przewodnika może wskazać zakładkę kluczem `zakladka`)
  const [tab, setTab] = useState<"jonowy" | "molekularny">(zakl);
  useEffect(() => setTab(zakl), [zakl, scene.step]);

  const zakladki = panel === "oba" && !wide;
  const pokaz = panel === "oba" ? (wide ? "oba" : tab) : panel;
  const TAB_H = 56;
  const W = pokaz === "oba" ? PW * 2 + 20 : PW;
  const H = PH + (zakladki ? TAB_H : 0);

  const jonowy = T < T_SOL && widok === "siec" ? <Siec n={n} sasiedzi={sasiedzi} blad={blad} T={T} /> : <Warstwa u={u} T={T} anim={anim} />;
  const opis = `Kryształ jonowy soli NaCl${pokaz === "oba" ? " i kryształ molekularny lodu" : ""}, temperatura ${T} stopni Celsjusza${u >= 50 ? ", warstwa przesunięta po uderzeniu" : ""}.`;

  return (
    <SvgStage ref={ref} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={opis}>
      <style>{`@media (prefers-reduced-motion: reduce) { .kjm g { transition: none !important; } } .kjm-tab { cursor: pointer; }`}</style>
      {zakladki &&
        (["jonowy", "molekularny"] as const).map((t, i) => {
          const on = tab === t;
          return (
            <g
              key={t}
              className="kjm-tab"
              role="button"
              tabIndex={0}
              aria-label={t === "jonowy" ? "Pokaż kryształ soli" : "Pokaż kryształ lodu"}
              aria-pressed={on}
              onClick={(e) => {
                e.stopPropagation();
                setTab(t);
              }}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setTab(t);
                }
              }}
            >
              <rect x={2 + i * (PW / 2)} y={2} width={PW / 2 - 6} height={TAB_H - 10} rx={(TAB_H - 10) / 2} fill={on ? C.accent : C.panel} fillOpacity={on ? 0.18 : 1} stroke={on ? C.accent : C.line} strokeWidth={1.6} />
              <text x={i * (PW / 2) + PW / 4} y={TAB_H / 2 + 2} textAnchor="middle" fontSize={FS + 1} fontWeight={700} fill={on ? C.accent : C.muted} fontFamily={FONT}>
                {t === "jonowy" ? "sól NaCl" : "lód H₂O"}
              </text>
            </g>
          );
        })}
      <g className="kjm" transform={`translate(0 ${zakladki ? TAB_H : 0})`}>
        {pokaz !== "molekularny" && <g>{jonowy}</g>}
        {pokaz !== "jonowy" && (
          <g transform={`translate(${pokaz === "oba" ? PW + 20 : 0} 0)`}>
            <Lod T={T} anim={anim} />
          </g>
        )}
      </g>
    </SvgStage>
  );
}
