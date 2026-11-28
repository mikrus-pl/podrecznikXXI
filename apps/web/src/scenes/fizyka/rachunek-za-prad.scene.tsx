/**
 * Rachunek za prąd (SVG): kalkulator „tabliczka znamionowa × czas pracy”.
 *
 * Każde urządzenie ma moc z tabliczki znamionowej i czas pracy w ciągu doby. Scena liczy energię zużytą w miesiącu
 * E = P · t (w kWh i w MJ: 1 kWh = 3,6 MJ) oraz koszt E · cena. Energię widać jako pasek z kratek: jedna kratka to
 * 1 kWh (przy większych zużyciach scena sama przechodzi na kratki po 10 albo 100 kWh i pisze o tym w legendzie).
 * Kliknięcie wiersza wybiera urządzenie; przyciski „−” i „+” zmieniają jego czas pracy. Pod spodem rachunek
 * wybranego urządzenia krok po kroku i suma całego zestawu.
 *
 * Elementy (id → YAML `parts`): "tabliczka", "slupek", "kratka", "czas", "rachunek", "razem", "porownanie".
 *
 * Stan (`params` / `state` / `controls`):
 *   zestaw   "zagadka" (czajnik 5 min i router całą dobę) | "zarowki" (żarówka 60 W i LED 9 W po 4 h)
 *            | "dom" (sześć urządzeń z tabeli w lekcji)                               (domyślnie "zagadka")
 *   cena     cena 1 kWh w złotych                                                      (1)
 *   dni      liczba dni rozliczenia                                                    (30)
 *   wybrane  id wybranego urządzenia (czajnik, router, zarowka, led, ladowarka, lodowka, czuwanie)
 *   czasy    własne czasy pracy w minutach na dobę, np. "czajnik=10,router=1440"       ("")
 * Czasy zmienione przyciskami i wybór wiersza są lokalne: wracają do ustawień kroku przy zmianie kroku albo zestawu.
 */
import { useMemo, type ReactNode } from "react";
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { useTween } from "../matematyka/wspolne-2d";
import { F, FONT, clamp, fmt, liczba, useElementSize, viewWidth } from "./svg-wspolne";
import { KOL, Przycisk, STYL_PRZYCISKOW, useKrokLokalny } from "./laboratorium-obwodow-wspolne";

const H = 440;
const FS = 15.5;
const MJ_NA_KWH = 3.6;

const KATALOG: Record<string, { nazwa: string; P: number }> = {
  czajnik: { nazwa: "czajnik", P: 2200 },
  router: { nazwa: "router Wi-Fi", P: 10 },
  zarowka: { nazwa: "żarówka żarowa", P: 60 },
  led: { nazwa: "żarówka LED", P: 9 },
  ladowarka: { nazwa: "ładowarka", P: 20 },
  lodowka: { nazwa: "lodówka", P: 150 },
  czuwanie: { nazwa: "tryb czuwania", P: 15 },
};
const KOLEJNOSC = Object.keys(KATALOG);

/** Zestawy urządzeń: czas pracy w minutach na dobę – liczby z lekcji. */
const ZESTAWY: Record<string, { id: string; min: number }[]> = {
  zagadka: [
    { id: "czajnik", min: 5 },
    { id: "router", min: 1440 },
  ],
  zarowki: [
    { id: "zarowka", min: 240 },
    { id: "led", min: 240 },
  ],
  dom: [
    { id: "czajnik", min: 10 },
    { id: "zarowka", min: 240 },
    { id: "led", min: 240 },
    { id: "ladowarka", min: 90 },
    { id: "lodowka", min: 300 },
    { id: "czuwanie", min: 1440 },
  ],
};

/** Czasy pracy do wyboru przyciskami [min na dobę]. */
const PROGI = [0, 5, 10, 15, 20, 30, 45, 60, 90, 120, 180, 240, 300, 360, 480, 600, 720, 960, 1200, 1440];

const czasTekst = (min: number) => (min < 60 ? `${liczba(min, 0)} min` : `${liczba(min / 60, 2)} h`);
const rowne = (v: number, d: number) => (Math.abs(Math.round(v * 10 ** d) / 10 ** d - v) < 1e-9 * Math.max(1, Math.abs(v)) ? "=" : "≈");
const zlote = (v: number) => `${fmt(v, 2)} zł`;

export default function RachunekZaPrad() {
  const scene = useScene();
  const zestawKey = String(useSceneValue("zestaw", "zagadka"));
  const zestaw = ZESTAWY[zestawKey] ?? ZESTAWY.zagadka!;
  const cena = clamp(Number(useSceneValue("cena", 1)) || 1, 0.05, 10);
  const dni = clamp(Math.round(Number(useSceneValue("dni", 30)) || 30), 1, 366);
  const czasyIn = String(useSceneValue("czasy", ""));
  const wybraneIn = String(useSceneValue("wybrane", ""));
  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const W = viewWidth(size, H, 380, 720, 500);
  const waski = W < 430;

  /* ── czasy pracy: z zestawu, nadpisane parametrem `czasy`, potem przyciskami ucznia ── */
  const start = useMemo(() => {
    const m: Record<string, number> = {};
    for (const z of ZESTAWY[zestawKey] ?? ZESTAWY.zagadka!) m[z.id] = z.min;
    for (const para of czasyIn.split(",")) {
      const [k, v] = para.split("=").map((x) => x.trim());
      if (k && KATALOG[k] && v !== undefined && v !== "" && Number.isFinite(Number(v))) m[k] = clamp(Number(v), 0, 1440);
    }
    return m;
  }, [zestawKey, czasyIn]);
  const [czasyL, setCzasy] = useKrokLokalny<Record<string, number>>(start, `${zestawKey}|${czasyIn}`);
  const [wybL, setWyb] = useKrokLokalny<string>(wybraneIn, `${zestawKey}|${wybraneIn}`);
  const wyb = zestaw.some((z) => z.id === wybL) ? wybL : zestaw[0]!.id;
  const minuty = (id: string) => czasyL[id] ?? start[id] ?? 0;

  /* ── rachunek: E = P · t ── */
  const wiersze = zestaw.map((z) => {
    const u = KATALOG[z.id]!;
    const min = minuty(z.id);
    const godz = (min / 60) * dni;
    const kWh = (u.P / 1000) * godz;
    return { id: z.id, nazwa: u.nazwa, P: u.P, min, godz, kWh, MJ: kWh * MJ_NA_KWH, koszt: kWh * cena };
  });
  const suma = wiersze.reduce((s, w) => s + w.kWh, 0);
  const maxE = Math.max(...wiersze.map((w) => w.kWh), 0.001);
  const kratka = maxE <= 26 ? 1 : maxE <= 260 ? 10 : 100; // ile kWh w jednej kratce
  const cele = KOLEJNOSC.map((id) => wiersze.find((w) => w.id === id)?.kWh ?? 0);
  const plynne = useTween(cele, 7, scene.motion > 0);
  const sel = wiersze.find((w) => w.id === wyb) ?? wiersze[0]!;

  const zmien = (kier: 1 | -1) => {
    const t = sel.min;
    let cel = t;
    if (kier > 0) cel = PROGI.find((p) => p > t + 1e-9) ?? 1440;
    else cel = [...PROGI].reverse().find((p) => p < t - 1e-9) ?? 0;
    if (cel !== t) setCzasy({ ...start, ...czasyL, [sel.id]: cel });
  };

  /* ── układ ── */
  const n = wiersze.length;
  const duze = n <= 3;
  const yTop = 31;
  const yPanel = 318;
  const wierszH = clamp((yPanel - 9 - yTop - (n === 2 ? 58 : 0)) / n, 44, 96);
  const hB = duze ? 28 : 15;
  const bx0 = 20;
  const barMax = W - bx0 - 104;
  const krok = clamp(barMax / Math.max(8, Math.ceil(maxE / kratka) + 0.5), 6, 34);
  const fsN = duze ? 17 : FS;

  /* ── porównanie dwóch urządzeń (zestawy dwuelementowe) ── */
  let porownanie: { t: string; k: string }[] = [];
  if (n === 2) {
    const [a, b] = [wiersze[0]!, wiersze[1]!];
    const hi = a.kWh >= b.kWh ? a : b;
    const lo = hi === a ? b : a;
    if (hi.kWh > 0 && Math.abs(hi.kWh - lo.kWh) > 1e-9)
      porownanie = [
        { t: `${hi.nazwa}: o ${liczba(hi.kWh - lo.kWh, 2)} kWh więcej`, k: F.text },
        { t: `${lo.nazwa}: o ${liczba((1 - lo.kWh / hi.kWh) * 100, 0)}% mniej energii`, k: KOL.energia },
      ];
    else if (hi.kWh > 0) porownanie = [{ t: "oba urządzenia zużywają tyle samo energii", k: F.text }];
  }

  /* ── rachunek wybranego urządzenia ── */
  const kW = sel.P / 1000;
  const liniaT = sel.min < 60 ? `t = ${dni} · ${czasTekst(sel.min)} = ${liczba(sel.min * dni, 0)} min ${rowne(sel.godz, 2)} ${liczba(sel.godz, 2)} h` : `t = ${dni} · ${czasTekst(sel.min)} ${rowne(sel.godz, 2)} ${liczba(sel.godz, 2)} h`;
  const liniaE = `E = ${liczba(kW, 3)} kW · ${liczba(sel.godz, 2)} h ${rowne(sel.kWh, 2)} ${liczba(sel.kWh, 2)} kWh ${rowne(sel.MJ, 2)} ${liczba(sel.MJ, 2)} MJ`;
  const liniaR = `razem: ${liczba(suma, 2)} kWh ${rowne(suma * MJ_NA_KWH, 1)} ${liczba(suma * MJ_NA_KWH, 1)} MJ → ${zlote(suma * cena)}`;

  const opis = `Rachunek za prąd: ${wiersze.map((w) => `${w.nazwa} ${w.P} W, ${czasTekst(w.min)} dziennie, ${liczba(w.kWh, 2)} kWh`).join("; ")}. Razem ${liczba(suma, 2)} kWh, ${zlote(suma * cena)}.`;
  const tekst = (x: number, y: number, t: ReactNode, o: { k?: string; w?: number; a?: "start" | "middle" | "end"; fs?: number } = {}) => (
    <text x={x} y={y} textAnchor={o.a ?? "start"} fontSize={o.fs ?? FS} fontWeight={o.w ?? 500} fill={o.k ?? F.text} fontFamily={FONT} pointerEvents="none" style={{ fontVariantNumeric: "tabular-nums" }}>
      {t}
    </text>
  );

  return (
    <SvgStage ref={svgRef} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={opis}>
      <style>{STYL_PRZYCISKOW}</style>

      {/* ── legenda: ile energii w jednej kratce ── */}
      <SvgPart id="kratka" anchor={[W - 26, 16]}>
        <rect x={8} y={2} width={W - 16} height={28} fill="transparent" />
        <rect x={bx0} y={7} width={15} height={15} rx={3} fill={KOL.energia} opacity={0.9} />
        {tekst(bx0 + 23, 20, `= ${kratka} kWh = ${liczba(kratka * MJ_NA_KWH, 1)} MJ, kosztuje ${zlote(kratka * cena)}`, { k: F.muted })}
      </SvgPart>

      {/* ── wiersze urządzeń ── */}
      <SvgPart id="tabliczka" anchor={[W * 0.57, yTop + (duze ? 22 : 12)]}>
        {wiersze.map((w, i) => {
          const y = yTop + i * wierszH;
          const b = y + (duze ? 30 : 17);
          return (
            <g key={w.id}>
              <text x={bx0} y={b} fontSize={fsN} fontFamily={FONT} pointerEvents="none">
                <tspan fontWeight={700} fill={F.text}>
                  {w.nazwa}
                </tspan>
                <tspan fill={F.muted}>{" · "}</tspan>
                <tspan fontWeight={700} fill={F.text}>{`${w.P} W`}</tspan>
                <tspan fill={F.muted}>{` · ${czasTekst(w.min)} ${waski && !duze ? "dz." : "dziennie"}`}</tspan>
              </text>
              {tekst(W - 18, b, zlote(w.koszt), { a: "end", w: 650, fs: fsN })}
            </g>
          );
        })}
      </SvgPart>
      <SvgPart id="slupek" anchor={[bx0 + barMax - 8, yTop + (duze ? 58 : 33)]}>
        {wiersze.map((w, i) => {
          const y = yTop + i * wierszH + (duze ? 44 : 25);
          const e = plynne[KOLEJNOSC.indexOf(w.id)] ?? w.kWh;
          const ile = Math.min(e / kratka, barMax / krok);
          const pelne = Math.floor(ile + 1e-6);
          const reszta = ile - pelne;
          return (
            <g key={w.id}>
              <rect x={bx0} y={y} width={barMax} height={hB} rx={4} fill="rgba(255,255,255,0.045)" />
              {Array.from({ length: pelne }, (_, k) => (
                <rect key={k} x={bx0 + k * krok} y={y} width={Math.max(1.5, krok - 2)} height={hB} rx={Math.min(3, krok / 4)} fill={KOL.energia} opacity={0.88} />
              ))}
              {reszta > 0.01 && <rect x={bx0 + pelne * krok} y={y} width={Math.max(1, (krok - 2) * reszta)} height={hB} rx={Math.min(2, krok / 5)} fill={KOL.energia} opacity={0.88} />}
              {tekst(W - 18, y + hB / 2 + 5.5, `${liczba(w.kWh, 2)} kWh`, { a: "end", k: KOL.energia, w: 700, fs: fsN })}
            </g>
          );
        })}
      </SvgPart>
      {/* wybór urządzenia: cały wiersz jest przyciskiem */}
      {wiersze.map((w, i) => {
        const y = yTop + i * wierszH;
        const on = w.id === sel.id;
        return (
          <g
            key={w.id}
            className="g1-btn"
            role="button"
            tabIndex={0}
            aria-label={w.nazwa[0]!.toUpperCase() + w.nazwa.slice(1)}
            aria-pressed={on}
            style={{ cursor: "pointer", outline: "none" }}
            onClick={(e) => {
              e.stopPropagation();
              setWyb(w.id);
            }}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                setWyb(w.id);
              }
            }}
          >
            <rect x={8} y={y + 1} width={W - 16} height={wierszH - 3} rx={10} fill={KOL.energia} fillOpacity={on ? 0.06 : 0} stroke={on ? KOL.energia : "transparent"} strokeWidth={1.6} />
          </g>
        );
      })}

      {/* ── porównanie dwóch urządzeń ── */}
      {porownanie.length > 0 && (
        <SvgPart id="porownanie" anchor={[W - 30, yTop + 2 * wierszH + 24]}>
          <rect x={8} y={yTop + 2 * wierszH + 2} width={W - 16} height={54} fill="transparent" />
          {porownanie.map((l, i) => (
            <g key={i}>{tekst(W / 2, yTop + 2 * wierszH + 24 + i * 23, l.t, { a: "middle", k: l.k, w: i === 1 ? 700 : 500, fs: waski ? FS : 16.5 })}</g>
          ))}
        </SvgPart>
      )}

      {/* ── czas pracy wybranego urządzenia ── */}
      <line x1={12} x2={W - 12} y1={yPanel - 5} y2={yPanel - 5} stroke={F.line} />
      <SvgPart id="czas" anchor={[W / 2, yPanel - 4]}>
        <Przycisk x={12} y={yPanel} w={52} h={44} label="−" aria="Krócej" rozmiar={24} onClick={() => zmien(-1)} />
        <Przycisk x={W - 64} y={yPanel} w={52} h={44} label="+" aria="Dłużej" rozmiar={24} onClick={() => zmien(1)} />
        <rect x={70} y={yPanel} width={W - 140} height={44} fill="transparent" />
        {tekst(W / 2, yPanel + 28, `${sel.nazwa}: ${czasTekst(sel.min)} dziennie`, { a: "middle", k: KOL.energia, w: 700, fs: 16 })}
      </SvgPart>

      {/* ── rachunek krok po kroku ── */}
      <SvgPart id="rachunek" anchor={[W - 24, yPanel + 62]}>
        <rect x={8} y={yPanel + 48} width={W - 16} height={44} fill="transparent" />
        {tekst(W / 2, yPanel + 64, liniaT, { a: "middle", k: F.muted })}
        {tekst(W / 2, yPanel + 84, liniaE, { a: "middle" })}
      </SvgPart>
      <SvgPart id="razem" anchor={[24, yPanel + 108]}>
        <rect x={8} y={yPanel + 94} width={W - 16} height={24} fill="transparent" />
        {tekst(W / 2, yPanel + 110, liniaR, { a: "middle", k: KOL.energia, w: 750, fs: 16 })}
      </SvgPart>
    </SvgStage>
  );
}
