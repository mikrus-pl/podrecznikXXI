/**
 * Kwadrat magiczny 3×3 (SVG).
 *
 * Przy każdym wierszu (z prawej), kolumnie (pod spodem) i przekątnej (narożniki pod kwadratem: ↙ i ↘) stoi na żywo
 * jej suma. Suma równa sumie magicznej 15 – akcent, inna – kolor błędu, linia z pustym polem – „?”.
 * Uczeń klika pole (zaznacza je), potem drugie pole – liczby zamieniają się miejscami; albo klika pole i liczbę
 * z rzędu 1–9 pod kwadratem – liczba w polu się zmienia. Liczba wpisana dwa razy świeci kolorem błędu.
 * W układzie „zadanie” (łamigłówka „napraw kwadrat magiczny”: 2 A 6 / 9 5 B / C 3 8) zmieniać można tylko pola A, B, C.
 * Podpowiedzi: „srodek” – środek leży na czterech liniach naraz; „pary” – liczby naprzeciw siebie przez środek
 * dają razem 10 (więc każda linia przez środek ma 10 + 5); „45” – 1 + 2 + … + 9 = 45, trzy wiersze po równo: 45 : 3 = 15.
 *
 * Elementy (id → YAML `parts`): "kwadrat", "srodek", "sumy-wierszy", "sumy-kolumn", "przekatne", "cyfry", "stan".
 * Stan: uklad ("wzor" | "pomieszany" | "zadanie"), pokaz ("" | "srodek" | "pary" | "45"), rozwiaz (bool – w układzie
 * „zadanie” wpisuje rozwiązanie). Zmiany ucznia są lokalne i wracają do układu kroku przy zmianie kroku lub układu.
 */
import { useEffect, useRef, useState } from "react";
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { FONT, P, useElementSize, viewWidth } from "./plansza";

const H = 450;
const MAGIA = 15;

type Pole = number | null;

const UKLADY: Record<string, { pola: Pole[]; stale?: boolean[]; litery?: (string | null)[] }> = {
  wzor: { pola: [8, 1, 6, 3, 5, 7, 4, 9, 2] },
  // ten sam kwadrat, ale 1 i 9 zamieniły się miejscami – psują się dwa wiersze
  pomieszany: { pola: [8, 9, 6, 3, 5, 7, 4, 1, 2] },
  // łamigłówka 1 z lekcji: wiatr wywiał A, B i C
  zadanie: {
    pola: [2, null, 6, 9, 5, null, null, 3, 8],
    stale: [true, false, true, true, true, false, false, true, true],
    litery: [null, "A", null, null, null, "B", "C", null, null],
  },
};
const ROZWIAZANIE_ZADANIA: Pole[] = [2, 7, 6, 9, 5, 1, 4, 3, 8];

/** Linie kwadratu: 3 wiersze, 3 kolumny, 2 przekątne (indeksy pól 0–8). */
const WIERSZE = [[0, 1, 2], [3, 4, 5], [6, 7, 8]];
const KOLUMNY = [[0, 3, 6], [1, 4, 7], [2, 5, 8]];
const PRZEK_GL = [0, 4, 8]; // ↘
const PRZEK_BOCZ = [2, 4, 6]; // ↙
const PARY: [number, number][] = [[0, 8], [1, 7], [2, 6], [3, 5]];

function suma(pola: Pole[], idx: number[]): number | null {
  let s = 0;
  for (const i of idx) {
    const v = pola[i];
    if (v == null) return null;
    s += v;
  }
  return s;
}

export default function KwadratMagiczny() {
  const scene = useScene();
  const ukladKey = String(useSceneValue("uklad", "wzor"));
  const pokaz = String(useSceneValue("pokaz", ""));
  const rozwiaz = !!useSceneValue("rozwiaz", false);
  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const W = viewWidth(size, H, 400, 900);

  const uklad = UKLADY[ukladKey] ?? UKLADY.wzor!;
  const start = ukladKey === "zadanie" && rozwiaz ? ROZWIAZANIE_ZADANIA : uklad.pola;
  const [pola, setPola] = useState<Pole[]>(start);
  const [wybor, setWyborState] = useState<number | null>(null);
  // kopia wyboru w ref – dwa szybkie kliknięcia widzą już nowy wybór
  const wyborRef = useRef<number | null>(null);
  const setWybor = (v: number | null) => {
    wyborRef.current = v;
    setWyborState(v);
  };
  const resetKey = `${ukladKey}|${rozwiaz}|${scene.step}`;
  useEffect(() => {
    setPola(start);
    setWybor(null);
  }, [resetKey]); // eslint-disable-line react-hooks/exhaustive-deps

  const zmienne = (i: number) => !uklad.stale?.[i];

  /* ── sumy i kontrola ── */
  const sW = WIERSZE.map((l) => suma(pola, l));
  const sK = KOLUMNY.map((l) => suma(pola, l));
  const sGl = suma(pola, PRZEK_GL);
  const sBo = suma(pola, PRZEK_BOCZ);
  const wszystkie = [...sW, ...sK, sGl, sBo];
  const zgodne = wszystkie.filter((s) => s === MAGIA).length;
  const ile = new Map<number, number>();
  pola.forEach((v) => v != null && ile.set(v, (ile.get(v) ?? 0) + 1));
  const powtorki = pola.some((v) => v != null && (ile.get(v) ?? 0) > 1);
  const pelny = pola.every((v) => v != null);
  const gotowe = pelny && zgodne === 8 && !powtorki && pola.every((v) => v! >= 1 && v! <= 9);

  /* ── geometria ── */
  const c = 80;
  const gx = W / 2 - (3 * c) / 2;
  const gy = 58;
  const cellX = (i: number) => gx + (i % 3) * c;
  const cellY = (i: number) => gy + Math.floor(i / 3) * c;
  const midX = (i: number) => cellX(i) + c / 2;
  const midY = (i: number) => cellY(i) + c / 2;
  const chipW = 54;
  const chipH = 32;
  const rowChipX = gx + 3 * c + 16 + chipW / 2;
  const colChipY = gy + 3 * c + 14 + chipH / 2;
  const leftChipX = gx - 16 - chipW / 2;

  const naSrodku = pokaz === "srodek";
  const liniaPrzezSrodek = (kind: "w" | "k" | "d", n: number) =>
    naSrodku && (kind === "d" || n === 1);

  const chip = (x: number, y: number, s: number | null, label: string, ring: boolean, key: string) => {
    const ok = s === MAGIA;
    const col = s == null ? P.dim : ok ? P.accent : P.warn;
    return (
      <g key={key}>
        <rect
          x={x - chipW / 2}
          y={y - chipH / 2}
          width={chipW}
          height={chipH}
          rx={chipH / 2}
          fill={col}
          fillOpacity={s == null ? 0 : ok ? 0.16 : 0.12}
          stroke={col}
          strokeWidth={ring ? 3 : 1.6}
          strokeDasharray={s == null ? "4 4" : undefined}
        />
        <text x={x} y={y + 6} textAnchor="middle" fontSize={18} fontWeight={700} fill={col} fontFamily={FONT} style={{ fontVariantNumeric: "tabular-nums" }}>
          {label}
          {s == null ? "?" : s}
        </text>
      </g>
    );
  };

  const klik = (i: number) => {
    if (!zmienne(i)) return;
    const w = wyborRef.current;
    if (w == null) setWybor(i);
    else if (w === i) setWybor(null);
    else {
      const a = w;
      setPola((p) => {
        const q = [...p];
        [q[a], q[i]] = [q[i]!, q[a]!];
        return q;
      });
      setWybor(null);
    }
  };
  const wpisz = (v: number) => {
    const a = wyborRef.current;
    if (a == null) return;
    setPola((p) => {
      const q = [...p];
      q[a] = v;
      return q;
    });
    setWybor(null);
  };

  /* ── napis u góry ── */
  let stan = `Suma magiczna ${MAGIA}  ·  zgodne linie: ${zgodne} z 8`;
  let stanKolor: string = P.text;
  if (pokaz === "45") stan = "1 + 2 + … + 9 = 45,  a 45 : 3 = 15";
  else if (pokaz === "srodek") stan = "Środek leży na 4 liniach naraz";
  else if (pokaz === "pary") {
    const ps = PARY.map(([a, b]) => ({ t: `${pola[a] ?? "?"}+${pola[b] ?? "?"}`, s: pola[a] != null && pola[b] != null ? pola[a]! + pola[b]! : null }));
    stan = ps.every((p) => p.s === 10) ? `${ps.map((p) => p.t).join(" = ")} = 10` : ps.map((p) => `${p.t}=${p.s ?? "?"}`).join("  ");
  } else if (gotowe) {
    stan = "Kwadrat magiczny! 8 sum po 15 ✓";
    stanKolor = P.accent;
  } else if (powtorki) {
    stan = "Ta sama liczba stoi tu dwa razy!";
    stanKolor = P.warn;
  }
  const podpowiedz =
    wybor != null
      ? "Kliknij drugie pole albo liczbę poniżej"
      : ukladKey === "zadanie"
        ? "Kliknij pole A, B albo C, potem liczbę"
        : "Kliknij dwa pola, żeby je zamienić";

  const zmienione = pola.some((v, i) => v !== start[i]);
  const padW = 40;
  const padG = 4;
  const padX0 = W / 2 - (9 * padW + 8 * padG) / 2;
  const padY = 360;

  return (
    <SvgStage ref={svgRef} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Kwadrat magiczny: ${stan}`}>
      <style>{`
        .km-pole, .km-btn { cursor: pointer; }
        .km-btn:hover rect { fill-opacity: .26; }
        .km-pole:hover rect.km-tlo { fill-opacity: .14; }
      `}</style>

      <SvgPart id="stan" anchor={[Math.min(W - 24, W / 2 + 210), 30]}>
        <text x={W / 2} y={36} textAnchor="middle" fontSize={18} fontWeight={600} fill={stanKolor} fontFamily={FONT}>
          {stan}
        </text>
      </SvgPart>

      {/* pasy podpowiedzi: wiersze (45 : 3) i linie przez środek */}
      {pokaz === "45" &&
        WIERSZE.map((_, r) => (
          <rect key={`b${r}`} x={gx - 6} y={gy + r * c + 6} width={3 * c + 12 + chipW + 16} height={c - 12} rx={12} fill="none" stroke={P.accent} strokeOpacity={0.5} strokeWidth={1.5} strokeDasharray="6 5" />
        ))}
      {pokaz === "pary" &&
        PARY.map(([a, b]) => (
          <line key={`p${a}`} x1={midX(a)} y1={midY(a)} x2={midX(b)} y2={midY(b)} stroke={P.x} strokeOpacity={0.55} strokeWidth={3} strokeLinecap="round" />
        ))}

      <SvgPart id="kwadrat" anchor={[gx - 14, gy - 4]}>
        {pola.map((v, i) => {
          const stale = !zmienne(i);
          const sel = wybor === i;
          const dubel = v != null && (ile.get(v) ?? 0) > 1;
          const wSrodkowejLinii = naSrodku && (i === 4 || Math.floor(i / 3) === 1 || i % 3 === 1 || PRZEK_GL.includes(i) || PRZEK_BOCZ.includes(i));
          const zmieniony = v !== uklad.pola[i];
          const kolor = dubel ? P.warn : !stale && ukladKey === "zadanie" ? P.x : zmieniony ? P.x : P.text;
          return (
            <g key={i} className={stale ? undefined : "km-pole"} role={stale ? undefined : "button"} aria-label={stale ? undefined : `Pole ${uklad.litery?.[i] ?? i + 1}: ${v ?? "puste"}`} onClick={(e) => { e.stopPropagation(); klik(i); }}>
              <rect
                className="km-tlo"
                x={cellX(i) + 3}
                y={cellY(i) + 3}
                width={c - 6}
                height={c - 6}
                rx={12}
                fill={sel ? P.accent : wSrodkowejLinii ? P.accent : "#f2f1f8"}
                fillOpacity={sel ? 0.2 : wSrodkowejLinii ? (i === 4 ? 0.22 : 0.07) : 0.06}
                stroke={sel ? P.accent : dubel ? P.warn : stale && ukladKey === "zadanie" ? P.faint : P.line}
                strokeOpacity={sel || dubel ? 1 : 0.45}
                strokeWidth={sel ? 3 : 1.5}
                strokeDasharray={v == null ? "6 5" : undefined}
              />
              {v != null ? (
                <text x={midX(i)} y={midY(i) + 13} textAnchor="middle" fontSize={38} fontWeight={700} fill={kolor} fontFamily={FONT}>
                  {v}
                </text>
              ) : (
                <text x={midX(i)} y={midY(i) + 11} textAnchor="middle" fontSize={30} fontStyle="italic" fill={P.muted} fontFamily={FONT}>
                  {uklad.litery?.[i] ?? "?"}
                </text>
              )}
            </g>
          );
        })}
      </SvgPart>

      <SvgPart id="srodek" anchor={[cellX(4) + c - 10, cellY(4) + 10]}>
        <rect x={cellX(4) + 3} y={cellY(4) + 3} width={c - 6} height={c - 6} rx={12} fill="none" stroke={naSrodku || scene.active === "srodek" ? P.accent : "none"} strokeWidth={3} pointerEvents="none" />
      </SvgPart>

      <SvgPart id="sumy-wierszy" anchor={[rowChipX + chipW / 2 + 4, gy + 6]}>
        {sW.map((s, r) => chip(rowChipX, gy + r * c + c / 2, s, "", pokaz === "45" || liniaPrzezSrodek("w", r), `w${r}`))}
      </SvgPart>
      <SvgPart id="sumy-kolumn" anchor={[gx + c / 2 - chipW / 2 - 4, colChipY + chipH / 2 + 6]}>
        {sK.map((s, k) => chip(gx + k * c + c / 2, colChipY, s, "", liniaPrzezSrodek("k", k), `k${k}`))}
      </SvgPart>
      <SvgPart id="przekatne" anchor={[leftChipX - chipW / 2 + 2, colChipY - chipH / 2 - 4]}>
        {/* cienkie przedłużenia przekątnych do ich sum */}
        <line x1={gx + 4} y1={gy + 3 * c - 4} x2={leftChipX + 12} y2={colChipY - chipH / 2 + 2} stroke={P.faint} strokeWidth={1.5} />
        <line x1={gx + 3 * c - 4} y1={gy + 3 * c - 4} x2={rowChipX - 12} y2={colChipY - chipH / 2 + 2} stroke={P.faint} strokeWidth={1.5} />
        {chip(leftChipX, colChipY, sBo, "↙ ", naSrodku, "d1")}
        {chip(rowChipX, colChipY, sGl, "↘ ", naSrodku, "d2")}
      </SvgPart>

      <SvgPart id="cyfry" anchor={[Math.min(W - 16, padX0 + 9 * padW + 8 * padG + 14), padY - 6]}>
        {Array.from({ length: 9 }, (_, k) => {
          const v = k + 1;
          const x = padX0 + k * (padW + padG);
          const aktywny = wybor != null;
          const uzyta = (ile.get(v) ?? 0) > 0;
          const col = aktywny ? (uzyta ? P.muted : P.accent) : P.dim;
          return (
            <g key={v} className="km-btn" role="button" aria-label={`Wpisz ${v}`} opacity={aktywny ? 1 : 0.55} onClick={(e) => { e.stopPropagation(); wpisz(v); }}>
              <rect x={x} y={padY} width={padW} height={42} rx={10} fill={col} fillOpacity={0.12} stroke={col} strokeWidth={1.4} />
              <text x={x + padW / 2} y={padY + 28} textAnchor="middle" fontSize={20} fontWeight={700} fill={col} fontFamily={FONT}>
                {v}
              </text>
            </g>
          );
        })}
      </SvgPart>

      {/* pod cyframi: podpowiedź albo – gdy coś zmieniono – przycisk „od nowa” */}
      {zmienione && wybor == null ? (
        <g className="km-btn" role="button" aria-label="Od nowa" onClick={(e) => { e.stopPropagation(); setPola(start); setWybor(null); }}>
          <rect x={W / 2 - 60} y={408} width={120} height={40} rx={20} fill={P.muted} fillOpacity={0.1} stroke={P.muted} strokeWidth={1.4} />
          <text x={W / 2} y={434} textAnchor="middle" fontSize={17} fontWeight={600} fill={P.muted} fontFamily={FONT}>
            ↺ od nowa
          </text>
        </g>
      ) : (
        <text x={W / 2} y={434} textAnchor="middle" fontSize={16} fill={P.muted} fontFamily={FONT}>
          {podpowiedz}
        </text>
      )}
    </SvgStage>
  );
}
