/**
 * Punkty procentowe (SVG, kl. VII) – podwyżki i obniżki, cena sprzed zmiany, procent a punkt procentowy.
 *
 * Tryb „zmiany” – kolejne zmiany procentowe na słupkach od zera (uczciwa oś). Każdy słupek to kwota po kolejnej
 *   zmianie: dodany kawałek – akcent, odjęty – przerywany obrys w akcencie. Niebieska klamra „100%” przy ostatnio
 *   pokazanym słupku to baza tej zmiany (poprzednia kwota). Między słupkami procent zmiany i jej mnożnik (· 1,2; · 0,8).
 *   Przerywana linia na wysokości kwoty wyjściowej i obrys różnicy na ostatnim słupku pokazują, że po +20% i −20%
 *   nie wracamy do 100 zł (zostaje 96 zł). `tempo` dokłada pod spodem drugi wykres: same stopy zmian (inflacja
 *   12% → 4% maleje, a poziom cen dalej rośnie). Klik w słupek pokazuje zmiany do tego słupka (`etap`).
 * Tryb „cofanie” – znamy kwotę, która jest `znany`% całości (80% ceny po obniżce = 240 zł, 115% po podwyżce,
 *   40% ceny jako zaliczka, 123% – cena brutto). Pasek 100% (10 klocków po 10%) i pasek znanej części w tej samej
 *   skali; etap 1 – 1% (cienki fioletowy pasek), etap 2 – pasek 100% wypełnia się jak 100 takich pasków,
 *   etap 3 – sprawdzenie w przód. `pulapka` – trzeci pasek: „dodaj 20% do ceny po obniżce” (20% od 240 zł)
 *   nie dochodzi do 100% (288 zł zamiast 300 zł).
 * Tryb „pp” – dwa paski z kratek po 1 punkcie procentowym: przed (np. 10%) i po (8%). Różnica na wspólnej osi
 *   procentów to punkty procentowe (2 p.p.); te same kratki porównane z całym starym paskiem (100%) to zmiana
 *   w procentach (2 z 10 = 20%). `pulapka` – znacznik, gdzie byłoby „o 2%” (10% · 0,98 = 9,8%).
 * Kolory: kwota znana – jasny neutralny, zmiana i szukana całość – akcent, baza 100% – niebieski,
 *   1% i stopy zmian – fioletowy, pułapka – różowy.
 *
 * Elementy (id → YAML `parts`):
 *   zmiany:  "poziom", "zmiana", "baza", "mnoznik", "roznica", "tempo";
 *   cofanie: "calosc", "znane", "jeden-procent", "sprawdzenie", "pulapka";
 *   pp:      "przed", "po", "punkty", "wzgledna", "pulapka".
 * Stan (`params` / `state` / `controls`):
 *   tryb ("zmiany" | "cofanie" | "pp"), etap (postęp; zmiany: 0…liczba zmian, cofanie: 0–3, pp: 0–2),
 *   zmiany:  start (kwota wyjściowa, 100), zmiany („20;-20”, „12;4” – procenty po średnikach, najwyżej 4;
 *            puste → z `p` i `kolejnosc`), p (procent zmiany, 20), kolejnosc ("podwyzka" | "obnizka" – co najpierw),
 *            jedn ("zł"), kolumny („pon.;wt.;śr.” – podpisy słupków), tempo (bool), nazwaTempa (podpis wykresu stóp);
 *   cofanie: znany (procent znanej części, 80), wartosc (240), jedn ("zł" | "km" …), nazwaCalosci, nazwaZnana,
 *            zmianaOpis (podpis brakującego / dodanego kawałka; "" – bez podpisu), pulapka (bool);
 *   pp:      przyklad („10-8”: przed-po w %), co (czego dotyczy, np. „inflacja”), pulapka (bool).
 */
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { FONT, P, useElementSize, viewWidth } from "./plansza";
import { useTween } from "./wspolne-2d";
import { K, KlamraPionowa, KlamraPozioma, Linia, Napis, PpCss, clamp, fit, ile, kw, mn, num, pct, srodek, type Kaw } from "./punkty-procentowe-wspolne";

const H = 440;

export default function PunktyProcentowe() {
  const tryb = String(useSceneValue("tryb", "zmiany"));
  if (tryb === "cofanie") return <Cofanie />;
  if (tryb === "pp") return <PunktyKontraProcenty />;
  return <Zmiany />;
}

const znak = (v: number) => (v > 0 ? "+" : v < 0 ? "−" : "");

/* ───────────────────────── kolejne zmiany ───────────────────────── */

function Zmiany() {
  const scene = useScene();
  const start = Math.max(1, num(useSceneValue<unknown>("start", 100), 100));
  const zRaw = String(useSceneValue<unknown>("zmiany", "") ?? "").trim();
  const p = clamp(num(useSceneValue<unknown>("p", 20), 20), 0, 100);
  const kol = String(useSceneValue("kolejnosc", "podwyzka"));
  let zm = zRaw
    ? zRaw
        .split(";")
        .map((s) => num(s.trim(), NaN))
        .filter((z) => Number.isFinite(z) && z > -100)
    : kol === "obnizka"
      ? [-p, p]
      : [p, -p];
  if (!zm.length) zm = [p, -p];
  zm = zm.slice(0, 4);
  const n = zm.length;
  const etap = clamp(Math.round(num(useSceneValue<unknown>("etap", n), n)), 0, n);
  const jedn = String(useSceneValue("jedn", "zł"));
  const kolumny = String(useSceneValue<unknown>("kolumny", "") ?? "")
    .split(";")
    .map((s) => s.trim())
    .filter(Boolean);
  const tempo = !!useSceneValue("tempo", false);
  const nazwaTempa = String(useSceneValue("nazwaTempa", "tempo zmian"));
  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const W = viewWidth(size, H, 440, 900);
  const narrow = W < 640;

  const v: number[] = [start];
  for (const z of zm) v.push(v[v.length - 1]! * (1 + z / 100));
  const maxV = Math.max(...v);
  const tw = useTween([...v, maxV], 7, scene.motion > 0);
  const tv = v.map((x, i) => tw[i] ?? x);
  const tmax = Math.max(1e-6, tw[n + 1] ?? maxV);

  const nazwa = (i: number) => kolumny[i] ?? (i === 0 ? "start" : `po ${i}. zmianie`);

  /* ── układ ── */
  const m = narrow ? 14 : 28;
  const cols = n + 1;
  const colW = (W - 2 * m) / cols;
  const barW = Math.min(colW * (narrow ? 0.46 : 0.4), 104);
  const cx = (i: number) => m + colW * (i + 0.5);
  const yTop = tempo ? 124 : 128;
  const yBot = tempo ? 258 : 318;
  const Y = (val: number) => yBot - (Math.max(0, val) / tmax) * (yBot - yTop);
  const yNazw = yBot + 24;
  const yDelta = yBot + (tempo ? 44 : 48);
  const fsVal = narrow ? 18 : 17;
  const fsNazw = narrow ? 17 : 16;

  /* ── rachunki ── */
  const mnoz = zm.map((z) => 1 + z / 100);
  const iloczyn = mnoz.slice(0, etap).reduce((a, b) => a * b, 1);
  const vk = v[etap]!;
  const L1: Kaw[] =
    etap === 0
      ? [
          { s: `${nazwa(0)}: `, c: P.muted, b: false },
          { s: `${ile(start, jedn)} = 100%` },
        ]
      : [
          { s: `${nazwa(etap)}: `, c: P.muted, b: false, opc: true },
          { s: `${znak(zm[etap - 1]!)}${pct(Math.abs(zm[etap - 1]!))} od ${ile(v[etap - 1]!, jedn)} = ` },
          { s: `${znak(vk - v[etap - 1]!)}${ile(Math.abs(vk - v[etap - 1]!), jedn)}`, c: K.zmiana },
          { s: ` → ${ile(vk, jedn)}` },
        ];
  const lancuch = `${kw(start)} · ${mnoz.slice(0, etap).map(mn).join(" · ")}`;
  const L2pelna = etap >= 2 ? `${lancuch} = ${kw(start)} · ${mn(iloczyn)} = ${ile(vk, jedn)}` : `${lancuch} = ${ile(vk, jedn)}`;
  const L2 = fit(L2pelna, 19, W - 24, true) >= 17 ? L2pelna : `${lancuch} = ${ile(vk, jedn)}`;
  const roznica = vk - start;
  const L3 =
    etap >= 2 && Math.abs(roznica) > 1e-9
      ? `${ile(vk, jedn)} to ${pct((vk / start) * 100)} kwoty wyjściowej – o ${ile(Math.abs(roznica), jedn)} ${roznica < 0 ? "mniej" : "więcej"}`
      : "";
  const L3krotko = `${pct((vk / start) * 100)} kwoty wyjściowej (${znak(roznica)}${ile(Math.abs(roznica), jedn)})`;

  /* ── tempo (drugi wykres: same stopy zmian) ── */
  const maxAbs = Math.max(1e-6, ...zm.map(Math.abs));
  const zero = 388;
  const sT = 40 / maxAbs;

  const setEtap = (k: number) => (e: { stopPropagation: () => void }) => {
    e.stopPropagation();
    if (k !== etap) scene.setValue("etap", k);
  };

  return (
    <SvgStage ref={svgRef} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`${L1.map((k) => k.s).join("")}. ${L2}`}>
      <PpCss />

      {/* objaśnienie ostatniej zmiany */}
      <Linia parts={L1} x={W / 2} y={30} fs={narrow ? 20 : 21} maxW={W - 20} minFs={17} />

      {/* oś */}
      <line x1={m - 4} x2={W - m + 4} y1={yBot} y2={yBot} stroke={P.line} strokeWidth={2} />

      {/* poziom: słupki od zera */}
      <SvgPart id="poziom" anchor={[cx(0) - barW / 2 - 14, Y(tv[0]!) + 16]}>
        {v.map((_, i) => {
          const shown = i <= etap;
          const x = cx(i) - barW / 2;
          const reszta = i === 0 ? tv[0]! : Math.min(tv[i]!, tv[i - 1]!);
          return (
            <g key={i} style={{ cursor: "pointer" }} onClick={setEtap(i)}>
              <rect x={cx(i) - colW / 2 + 2} y={yTop - 30} width={colW - 4} height={yBot - yTop + 30} fill="transparent" />
              {shown ? (
                <rect x={x} y={Y(reszta)} width={barW} height={yBot - Y(reszta)} rx={3} fill={K.poziomMocny} stroke={P.line} strokeWidth={1.2} />
              ) : (
                <rect x={x} y={yBot - 34} width={barW} height={34} rx={3} fill="none" stroke={P.faint} strokeWidth={1.5} strokeDasharray="5 5" />
              )}
              {shown && (
                <Napis t={ile(v[i]!, jedn)} x={cx(i)} y={Y(Math.max(i > 0 && v[i]! < v[i - 1]! ? tv[i - 1]! : tv[i]!, i === etap && etap >= 2 ? start : 0)) - 10} fs={fsVal} maxW={colW - 6} c={i === etap ? P.text : P.muted} weight={700} />
              )}
              {!shown && <Napis t="?" x={cx(i)} y={yBot - 44} fs={fsVal} maxW={colW} c={P.dim} weight={700} />}
              <Napis t={nazwa(i)} x={cx(i)} y={yNazw} fs={fsNazw} maxW={colW - 6} c={i === etap ? P.text : P.muted} weight={i === etap ? 700 : 500} />
            </g>
          );
        })}
      </SvgPart>

      {/* zmiana: dodany kawałek (akcent) albo odjęty (przerywany obrys) */}
      <SvgPart id="zmiana" anchor={[cx(Math.max(1, etap)) + barW / 2 + 14, Y(Math.max(tv[Math.max(1, etap)]!, tv[Math.max(1, etap) - 1]!)) + 10]}>
        {zm.map((z, k) => {
          const i = k + 1;
          if (i > etap) return null;
          const x = cx(i) - barW / 2;
          const hi = Y(Math.max(tv[i]!, tv[i - 1]!));
          const lo = Y(Math.min(tv[i]!, tv[i - 1]!));
          const d = v[i]! - v[i - 1]!;
          return (
            <g key={i} pointerEvents="none">
              {z > 0 ? (
                <rect x={x} y={hi} width={barW} height={Math.max(0, lo - hi)} rx={2} fill={K.zmiana} fillOpacity={0.88} />
              ) : (
                <rect x={x + 1} y={hi} width={barW - 2} height={Math.max(0, lo - hi)} rx={2} fill="none" stroke={K.zmiana} strokeWidth={2} strokeDasharray="5 4" />
              )}
              <Napis t={`${znak(d)}${ile(Math.abs(d), jedn)}`} x={cx(i)} y={yDelta} fs={fsNazw} maxW={colW - 6} c={K.zmiana} weight={700} />
            </g>
          );
        })}
      </SvgPart>

      {/* baza ostatniej zmiany: 100% = poprzednia kwota */}
      <SvgPart id="baza" anchor={[cx(Math.max(1, etap)) - barW / 2 - 30, Y(tv[Math.max(0, etap - 1)]!) - 12]}>
        {etap >= 1 && (
          <g className="pp-fade" pointerEvents="none">
            <KlamraPionowa x={cx(etap) - barW / 2 - 7} y1={Y(tv[etap - 1]!)} y2={yBot} dir={-1} color={K.baza} />
            <text
              x={cx(etap) - barW / 2 - 16}
              y={Y(tv[etap - 1]!) + 0.72 * (yBot - Y(tv[etap - 1]!))}
              dy="0.36em"
              textAnchor="end"
              fontSize={fit("100%", narrow ? 17 : 16, Math.max(24, colW - barW - 24), true)}
              fontWeight={700}
              fill={K.baza}
              fontFamily={FONT}
            >
              100%
            </text>
          </g>
        )}
      </SvgPart>

      {/* mnożniki między słupkami + łańcuch mnożeń */}
      <SvgPart id="mnoznik" anchor={[W - 24, 58]}>
        {zm.map((z, k) => {
          const i = k + 1;
          if (i > etap) return null;
          const gx = (cx(i - 1) + cx(i)) / 2;
          const gy = Math.max(Y(tv[i]!), Y(tv[i - 1]!)) + 26;
          const gap = colW - barW - 8;
          return (
            <g key={i} pointerEvents="none" className="pp-fade">
              <Napis t={`${znak(z)}${pct(Math.abs(z))}`} x={gx} y={gy} fs={narrow ? 18 : 17} maxW={gap} c={K.zmiana} weight={700} />
              <Napis t={`· ${mn(1 + z / 100)}`} x={gx} y={gy + 22} fs={narrow ? 16 : 15} maxW={gap} c={P.muted} weight={600} />
              <path
                d={`M${cx(i - 1) + barW / 2 + 4},${gy + 34} L${cx(i) - barW / 2 - 6},${gy + 34} m-7,-5 l7,5 l-7,5`}
                fill="none"
                stroke={P.muted}
                strokeWidth={1.6}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </g>
          );
        })}
        {etap >= 1 && <Napis t={L2} x={W / 2} y={60} fs={19} maxW={W - 24} c={P.text} weight={700} />}
      </SvgPart>

      {/* różnica względem kwoty wyjściowej */}
      <SvgPart id="roznica" anchor={[cx(etap) + barW / 2 + 16, Y(Math.max(tv[etap]!, start)) - 6]}>
        {etap >= 2 && (
          <g className="pp-fade" pointerEvents="none">
            <line x1={m} x2={W - m} y1={Y(start)} y2={Y(start)} stroke={K.baza} strokeWidth={1.4} strokeDasharray="6 6" opacity={0.85} />
            {Math.abs(roznica) > 1e-9 && (
              <rect
                x={cx(etap) - barW / 2 - 4}
                y={Math.min(Y(tv[etap]!), Y(start))}
                width={barW + 8}
                height={Math.max(2, Math.abs(Y(tv[etap]!) - Y(start)))}
                rx={2}
                fill={roznica < 0 ? K.pulapka : K.zmiana}
                fillOpacity={0.25}
                stroke={roznica < 0 ? K.pulapka : K.zmiana}
                strokeWidth={2}
              />
            )}
            {L3 && <Napis t={L3} alt={L3krotko} minFs={17} x={W / 2} y={tempo ? 426 : 410} fs={narrow ? 19 : 18} maxW={W - 24} c={roznica < 0 ? K.pulapka : P.text} weight={700} />}
          </g>
        )}
      </SvgPart>

      {/* tempo zmian: drugi wykres z samymi stopami */}
      {tempo && (
        <SvgPart id="tempo" anchor={[m + 8, zero - 52]}>
          <g pointerEvents="none" fontFamily={FONT}>
            <line x1={m - 4} x2={W - m + 4} y1={zero} y2={zero} stroke={P.faint} strokeWidth={1.5} />
            <Napis t={nazwaTempa} x={m} y={zero - 46} fs={narrow ? 16 : 15} maxW={colW - 4} c={K.tempo} anchor="start" weight={700} />
            {zm.map((z, k) => {
              const i = k + 1;
              if (i > etap) return null;
              const h = Math.abs(z) * sT;
              const hh = z < 0 ? Math.min(h, 16) : h;
              const bw = barW * 0.62;
              return (
                <g key={i} className="pp-fade">
                  <rect x={cx(i) - bw / 2} y={z >= 0 ? zero - hh : zero} width={bw} height={Math.max(1.5, hh)} rx={2} fill={K.tempo} fillOpacity={0.8} />
                  <Napis t={`${znak(z)}${pct(Math.abs(z))}`} x={cx(i)} y={z >= 0 ? zero - hh - 7 : zero - 7} fs={narrow ? 16 : 15} maxW={colW - 6} c={K.tempo} weight={700} />
                </g>
              );
            })}
          </g>
        </SvgPart>
      )}
    </SvgStage>
  );
}

/* ───────────────────────── cena sprzed zmiany (szukanie całości) ───────────────────────── */

function Cofanie() {
  const scene = useScene();
  const znany = clamp(num(useSceneValue<unknown>("znany", 80), 80), 1, 250);
  const wartosc = Math.max(0.01, num(useSceneValue<unknown>("wartosc", 240), 240));
  const jedn = String(useSceneValue("jedn", "zł"));
  const nazwaCalosci = String(useSceneValue("nazwaCalosci", "cena przed zmianą"));
  const nazwaZnana = String(useSceneValue("nazwaZnana", "cena po zmianie"));
  const zmOpis = useSceneValue<unknown>("zmianaOpis", null);
  const etap = clamp(Math.round(num(useSceneValue<unknown>("etap", 3), 3)), 0, 3);
  const pulapka = !!useSceneValue("pulapka", false) && Math.abs(znany - 100) > 1e-9;
  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const W = viewWidth(size, H, 440, 900);
  const narrow = W < 640;

  const jeden = wartosc / znany;
  const calosc = jeden * 100;
  const mnoz = znany / 100;
  const d = znany - 100;
  const naiwnie = wartosc * (1 - d / 100); // „dodaj/odejmij ten sam procent od nowej kwoty”
  const sprawdzNaiwnie = naiwnie * mnoz;
  const naiwnieProc = (naiwnie / calosc) * 100;
  const opisZmiany = zmOpis === null ? `${znak(d)}${pct(Math.abs(d))}` : String(zmOpis);

  const m = narrow ? 18 : 34;
  const L = W - 2 * m;
  const sMax = Math.max(100, znany, pulapka ? naiwnieProc : 0);
  const X = (pc: number) => m + (pc / sMax) * L;
  const [fill] = useTween([etap >= 2 ? 1 : 0], 3.2, scene.motion > 0);
  const f = fill ?? 0;

  const yA = 64;
  const yB = 152;
  const yC = 262;
  const hA = 44;
  const fsLab = narrow ? 17 : 17;
  const ciecia = (y: number, h: number, doPc: number) =>
    Array.from({ length: Math.floor((doPc - 1e-9) / 10) }, (_, i) => (
      <line key={i} x1={X((i + 1) * 10)} x2={X((i + 1) * 10)} y1={y + 3} y2={y + h - 3} stroke={K.ciemny} strokeOpacity={0.55} strokeWidth={1.4} />
    ));

  const linie: Kaw[][] = [];
  if (etap === 0) linie.push([{ s: "Ile to 100%? Najpierw policz 1%.", c: P.muted, b: false }]);
  if (etap >= 1) linie.push([{ s: "1% → " }, { s: `${kw(wartosc)} : ${kw(znany)} = ` }, { s: ile(jeden, jedn), c: P.y }]);
  if (etap >= 2) {
    const kr = `   (krócej: ${kw(wartosc)} : ${mn(mnoz)})`;
    const baza: Kaw[] = [{ s: "100% → " }, { s: `${ile(jeden, jedn)} · 100 = ` }, { s: ile(calosc, jedn), c: K.zmiana }];
    const dl = baza.map((k) => k.s).join("") + kr;
    linie.push(fit(dl, 20, W - 24, true) >= 16 ? [...baza, { s: kr, c: P.muted, b: false }] : baza);
  }
  if (etap >= 3) linie.push([{ s: "sprawdzenie: ", c: P.muted, b: false }, { s: `${kw(calosc)} · ${mn(mnoz)} = ${ile(wartosc, jedn)} ✓` }]);
  const yL0 = pulapka ? 358 : 300;
  const dyL = pulapka ? 28 : 36;

  const zrozumiale = etap >= 2 ? ile(calosc, jedn) : "?";

  return (
    <SvgStage ref={svgRef} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`${pct(znany)} to ${ile(wartosc, jedn)}; 100% to ${zrozumiale}`}>
      <PpCss />

      {/* całość = 100% */}
      <SvgPart id="calosc" anchor={[m - 2, yA + hA / 2]}>
        <Napis t={`${nazwaCalosci} = 100%`} x={m} y={yA - 12} fs={fsLab} maxW={X(100) - m - 90} c={K.baza} anchor="start" weight={700} />
        <Napis t={zrozumiale} x={X(100)} y={yA - 12} fs={narrow ? 20 : 20} maxW={88} c={etap >= 2 ? K.zmiana : P.muted} anchor="end" weight={700} />
        <rect x={m} y={yA} width={X(100) - m} height={hA} rx={5} fill="rgba(242,241,248,0.05)" stroke={P.line} strokeWidth={2} />
        <rect x={m} y={yA} width={(X(100) - m) * f} height={hA} rx={5} fill={K.zmiana} fillOpacity={0.6} pointerEvents="none" />
        {ciecia(yA, hA, 100)}
      </SvgPart>

      {/* linia 100% przez wszystkie paski */}
      <line x1={X(100)} x2={X(100)} y1={yA - 4} y2={(pulapka ? yC + 40 : yB + hA) + 6} stroke={K.baza} strokeWidth={1.6} strokeDasharray="5 5" pointerEvents="none" />

      {/* znana część */}
      <SvgPart id="znane" anchor={[Math.min(X(znany), W - m) - 4, yB - 22]}>
        <Napis t={`${nazwaZnana} = ${pct(znany)}`} x={m} y={yB - 12} fs={fsLab} maxW={znany > 100 ? X(100) - m - 10 : L} c={P.text} anchor="start" weight={700} />
        <rect x={m} y={yB} width={X(znany) - m} height={hA} rx={5} fill={K.poziomMocny} stroke={P.line} strokeWidth={1.4} />
        {ciecia(yB, hA, znany)}
        {X(Math.min(znany, 100)) - m >= 96 ? (
          <Napis t={ile(wartosc, jedn)} x={(m + X(Math.min(znany, 100))) / 2} y={yB + hA / 2 + 7} fs={narrow ? 19 : 19} maxW={X(Math.min(znany, 100)) - m - 8} c={P.text} weight={700} />
        ) : (
          <Napis t={ile(wartosc, jedn)} x={X(znany) + 10} y={yB + hA / 2 + 7} fs={narrow ? 19 : 19} maxW={L / 2} c={P.text} anchor="start" weight={700} />
        )}
        {znany < 100 && (
          <g pointerEvents="none">
            <rect x={X(znany) + 1} y={yB + 1} width={X(100) - X(znany) - 2} height={hA - 2} rx={4} fill="none" stroke={P.muted} strokeWidth={1.6} strokeDasharray="5 4" />
            {opisZmiany && (
              <Napis t={opisZmiany} x={(X(znany) + X(100)) / 2} y={yB + hA / 2 + 6} fs={narrow ? 16 : 16} maxW={X(100) - X(znany) - 6} c={P.muted} weight={700} />
            )}
          </g>
        )}
        {znany > 100 && <rect x={X(100) + 1} y={yB + 1} width={Math.max(1, X(znany) - X(100) - 2)} height={hA - 2} rx={4} fill={P.text} fillOpacity={0.14} pointerEvents="none" />}
        {znany > 100 && opisZmiany && (
          <Napis t={opisZmiany} x={(X(100) + X(znany)) / 2} y={yB - 12} fs={narrow ? 16 : 16} maxW={Math.max(40, X(znany) - X(100) + 30)} c={P.muted} weight={700} />
        )}
      </SvgPart>

      {/* 1% */}
      <SvgPart id="jeden-procent" anchor={[m + 26, yB + hA + 24]}>
        {etap >= 1 && (
          <g className="pp-fade" pointerEvents="none">
            <rect x={m} y={yB - 3} width={Math.max(3, X(1) - m)} height={hA + 6} rx={1.5} fill={P.y} />
            <path d={`M${m + Math.max(3, X(1) - m) / 2},${yB + hA + 3} L${m + 10},${yB + hA + 14}`} stroke={P.y} strokeWidth={1.6} fill="none" />
            <Napis t={`1% = ${ile(jeden, jedn)}`} x={m + 14} y={yB + hA + 26} fs={narrow ? 17 : 16} maxW={L / 2} c={P.y} anchor="start" weight={700} />
            {etap >= 2 && <rect x={m} y={yA - 3} width={Math.max(3, X(1) - m)} height={hA + 6} rx={1.5} fill={P.y} />}
          </g>
        )}
      </SvgPart>

      {/* pułapka: ten sam procent od nowej kwoty */}
      {pulapka && (
        <SvgPart id="pulapka" anchor={[Math.min(X(Math.max(znany, naiwnieProc)), W - m) - 4, yC - 22]}>
          <Napis
            t={`pułapka: ${ile(wartosc, jedn)} ${d < 0 ? "+" : "−"} ${pct(Math.abs(d))} od ${ile(wartosc, jedn)} = ${ile(naiwnie, jedn)}`}
            x={m}
            y={yC - 12}
            fs={fsLab}
            maxW={L}
            c={K.pulapka}
            anchor="start"
            weight={700}
          />
          <rect x={m} y={yC} width={X(Math.min(znany, naiwnieProc)) - m} height={36} rx={5} fill={K.poziom} stroke={P.faint} strokeWidth={1.2} />
          <rect
            x={X(Math.min(znany, naiwnieProc)) + 1}
            y={yC + 1}
            width={Math.abs(X(naiwnieProc) - X(znany)) - 2}
            height={34}
            rx={4}
            fill={d < 0 ? K.pulapka : "none"}
            fillOpacity={0.3}
            stroke={K.pulapka}
            strokeWidth={1.8}
            strokeDasharray={d < 0 ? undefined : "5 4"}
          />
          <Napis
            t={`${kw(naiwnie)} · ${mn(mnoz)} = ${ile(sprawdzNaiwnie, jedn)} ≠ ${ile(wartosc, jedn)} ✗`}
            x={m}
            y={yC + 58}
            fs={narrow ? 17 : 17}
            maxW={L}
            c={K.pulapka}
            anchor="start"
            weight={700}
          />
        </SvgPart>
      )}

      {/* rachunek: 1% → 100% → sprawdzenie */}
      <SvgPart id="sprawdzenie" anchor={[W - m - 6, yL0 - 24]}>
        {linie.map((l, i) => (
          <Linia key={i} parts={l} x={W / 2} y={yL0 + i * dyL} fs={narrow ? 20 : 20} maxW={W - 24} />
        ))}
      </SvgPart>
    </SvgStage>
  );
}

/* ───────────────────────── procent a punkt procentowy ───────────────────────── */

const CO: Record<string, string> = {
  "10-8": "inflacja",
  "4-5": "oprocentowanie lokaty",
  "25-20": "poparcie w sondażu",
  "4-6": "bezrobocie",
  "8-6": "bezrobocie",
  "12-4": "inflacja",
};

function PunktyKontraProcenty() {
  const przyklad = String(useSceneValue<unknown>("przyklad", "10-8"));
  const dop = /^\s*(\d+(?:[.,]\d+)?)\s*-\s*(\d+(?:[.,]\d+)?)\s*$/.exec(przyklad);
  const a = Math.max(0.5, dop ? num(dop[1], 10) : 10);
  const b = Math.max(0, dop ? num(dop[2], 8) : 8);
  const co = String(useSceneValue("co", CO[przyklad] ?? "wartość"));
  const etap = clamp(Math.round(num(useSceneValue<unknown>("etap", 2), 2)), 0, 2);
  const pulapka = !!useSceneValue("pulapka", false) && Math.abs(a - b) > 1e-9;
  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const W = viewWidth(size, H, 440, 900);
  const narrow = W < 640;

  const roz = b - a;
  const pp = Math.abs(roz);
  const wzg = (pp / a) * 100;
  const spadek = roz < 0;
  const duch = a * (1 + roz / 100); // „o 2%” zamiast „o 2 p.p.”
  const M = Math.max(2, Math.ceil((Math.max(a, b) * 1.2) / 2) * 2);

  const m = narrow ? 18 : 40;
  const L = W - 2 * m;
  const X = (v: number) => m + (v / M) * L;
  const cw = L / M;
  const yP = 84;
  const yQ = 198;
  const hb = 42;
  const yOs = yQ + hb + 10;
  const krokOsi = M <= 16 ? 2 : 5;

  const kratki = (ile: number, y: number, kolor: string, op: number) =>
    Array.from({ length: Math.ceil(ile - 1e-9) }, (_, i) => {
      const w = Math.min(1, ile - i) * cw;
      return <rect key={i} x={X(i) + 1} y={y} width={Math.max(1, w - 2)} height={hb} rx={2} fill={kolor} fillOpacity={op} />;
    });

  const jednostki = (v: number) => `${kw(v, 2)} ${odmPkt(v)}`;
  const dokladnie = Math.abs(wzg * 100 - Math.round(wzg * 100)) < 1e-6;
  const linie: Kaw[][] = [];
  if (etap === 0) linie.push([{ s: `Jak opisać zmianę z ${pct(a)} na ${pct(b)}?`, c: P.muted, b: false }]);
  if (etap >= 1)
    linie.push([
      { s: "różnica: ", c: P.muted, b: false },
      { s: `${pct(Math.max(a, b))} − ${pct(Math.min(a, b))} = ` },
      { s: `${kw(pp)} p.p.`, c: K.zmiana },
      { s: ` (${spadek ? "spadek" : "wzrost"} o ${jednostki(pp)})`, c: P.muted, b: false, opc: true },
    ]);
  if (etap >= 2)
    linie.push([
      { s: "względnie: ", c: P.muted, b: false },
      { s: `${kw(pp)} : ${kw(a)} ${dokladnie ? "=" : "≈"} ` },
      { s: pct(wzg, 1), c: K.baza },
      { s: ` (${spadek ? "spadek" : "wzrost"} o ${pct(wzg, 1)})`, c: P.muted, b: false, opc: true },
    ]);
  if (pulapka)
    linie.push([
      { s: `„${spadek ? "spadek" : "wzrost"} o ${pct(pp)}” dałby ${pct(a)} · ${mn(1 + roz / 100)} = ${pct(duch, 3)}`, c: K.pulapka },
      { s: `, a nie ${pct(b)}`, c: K.pulapka, opc: true },
    ]);
  const yL0 = 342;

  return (
    <SvgStage ref={svgRef} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`${co}: ${pct(a)} → ${pct(b)}, ${kw(pp)} p.p., ${pct(wzg, 1)}`}>
      <PpCss />
      <Linia parts={[{ s: `${co}: ` , c: P.muted, b: false }, { s: `${pct(a)} → ${pct(b)}` }]} x={W / 2} y={32} fs={narrow ? 21 : 22} maxW={W - 20} />

      {/* przed */}
      <SvgPart id="przed" anchor={[X(a) + 16, yP + hb / 2]}>
        <Napis t={`przed: ${pct(a)}`} x={m} y={yP - 12} fs={narrow ? 17 : 17} maxW={L / 2} c={P.text} anchor="start" weight={700} />
        {kratki(a, yP, P.text, 0.32)}
      </SvgPart>

      {/* względnie: te same kratki na tle całego starego paska (100%) */}
      <SvgPart id="wzgledna" anchor={[X(a / 2), yP + hb + 30]}>
        {etap >= 2 && (
          <g className="pp-fade" pointerEvents="none">
            {Array.from({ length: Math.ceil(Math.min(pp, a) - 1e-9) }, (_, i) => {
              const od = a - Math.min(pp, a) + i;
              const w = Math.min(1, a - od) * cw;
              return <rect key={i} x={X(od) + 1.5} y={yP + 1.5} width={Math.max(1, w - 3)} height={hb - 3} rx={2} fill="none" stroke={K.zmiana} strokeWidth={2.2} />;
            })}
            <KlamraPozioma x1={X(0) + 1} x2={X(a) - 1} y={yP + hb + 8} dir={1} color={K.baza} />
            <Napis t={`stara wartość = 100%  ·  ${kw(pp)} z ${kw(a)} kratek`} x={srodek(X(a / 2), `stara wartość = 100%  ·  ${kw(pp)} z ${kw(a)} kratek`, 16, m, W - m)} y={yP + hb + 31} fs={narrow ? 16 : 16} maxW={L} c={K.baza} weight={700} />
          </g>
        )}
      </SvgPart>

      {/* po */}
      <SvgPart id="po" anchor={[X(Math.max(a, b)) + 16, yQ + hb / 2]}>
        <Napis t={`po: ${pct(b)}`} x={m} y={yQ - 12} fs={narrow ? 17 : 17} maxW={L / 3} c={P.text} anchor="start" weight={700} />
        {kratki(Math.min(a, b), yQ, P.text, 0.32)}
        {Array.from({ length: Math.ceil(pp - 1e-9) }, (_, i) => {
          const od = Math.min(a, b) + i;
          const w = Math.min(1, Math.max(a, b) - od) * cw;
          return spadek ? (
            <rect key={i} x={X(od) + 1.5} y={yQ + 1.5} width={Math.max(1, w - 3)} height={hb - 3} rx={2} fill="none" stroke={K.zmiana} strokeWidth={1.8} strokeDasharray="4 3" />
          ) : (
            <rect key={i} x={X(od) + 1} y={yQ} width={Math.max(1, w - 2)} height={hb} rx={2} fill={K.zmiana} fillOpacity={0.85} />
          );
        })}
        {/* oś procentów */}
        <line x1={m} x2={W - m + 6} y1={yOs} y2={yOs} stroke={P.line} strokeWidth={1.6} pointerEvents="none" />
        {Array.from({ length: M + 1 }, (_, i) => (
          <g key={i} pointerEvents="none">
            <line x1={X(i)} x2={X(i)} y1={yOs} y2={yOs + (i % krokOsi === 0 ? 7 : 4)} stroke={P.line} strokeWidth={i % krokOsi === 0 ? 1.6 : 1} opacity={i % krokOsi === 0 ? 1 : 0.6} />
            {i % krokOsi === 0 && (
              <text x={X(i)} y={yOs + 24} textAnchor="middle" fontSize={narrow ? 15 : 14} fill={P.dim} fontFamily={FONT}>
                {i}%
              </text>
            )}
          </g>
        ))}
        {/* prowadnice od pasków do osi */}
        <g pointerEvents="none" stroke={P.faint} strokeWidth={1.2} strokeDasharray="3 4">
          <line x1={X(a)} x2={X(a)} y1={yP + hb} y2={yOs} />
          <line x1={X(b)} x2={X(b)} y1={yQ + hb} y2={yOs} />
        </g>
      </SvgPart>

      {/* punkty procentowe: odległość na osi */}
      <SvgPart id="punkty" anchor={[X(Math.max(a, b)) + 18, yOs + 46]}>
        {etap >= 1 && (
          <g className="pp-fade" pointerEvents="none">
            <KlamraPozioma x1={X(Math.min(a, b))} x2={X(Math.max(a, b))} y={yOs + 36} dir={1} color={K.zmiana} />
            <Napis t={`${kw(pp)} p.p.`} x={srodek(X((a + b) / 2), `${kw(pp)} p.p.`, 18, m, W - m)} y={yOs + 58} fs={narrow ? 18 : 18} maxW={Math.max(70, L / 2)} c={K.zmiana} weight={700} />
          </g>
        )}
      </SvgPart>

      {/* pułapka: gdzie byłoby „o 2%” */}
      {pulapka && (
        <SvgPart id="pulapka" anchor={[X(duch) + 14, yQ - 30]}>
          <g pointerEvents="none">
            <line x1={X(duch)} x2={X(duch)} y1={yQ - 4} y2={yOs + 4} stroke={K.pulapka} strokeWidth={2.4} strokeDasharray="5 4" />
            <path d={`M${X(duch)},${yOs + 2} l-6,-10 h12 Z`} fill={K.pulapka} />
            <Napis
              t={`„o ${pct(pp)}”: ${pct(duch, 3)}`}
              x={srodek(X(duch), `„o ${pct(pp)}”: ${pct(duch, 3)}`, 16, m, W - m)}
              y={yQ - 12}
              fs={narrow ? 16 : 16}
              maxW={150}
              c={K.pulapka}
              weight={700}
            />
          </g>
        </SvgPart>
      )}

      <g>
        {linie.map((l, i) => (
          <Linia key={i} parts={l} x={W / 2} y={yL0 + i * 30} fs={narrow ? 19 : 19} maxW={W - 20} />
        ))}
      </g>
    </SvgStage>
  );
}

/** 1 punkt procentowy, 2–4 punkty procentowe, 5 punktów procentowych (ułamki: „punktu procentowego”). */
function odmPkt(v: number) {
  if (!Number.isInteger(v)) return "punktu procentowego";
  if (v === 1) return "punkt procentowy";
  const j = v % 10;
  const d = Math.floor(v / 10) % 10;
  return j >= 2 && j <= 4 && d !== 1 ? "punkty procentowe" : "punktów procentowych";
}
