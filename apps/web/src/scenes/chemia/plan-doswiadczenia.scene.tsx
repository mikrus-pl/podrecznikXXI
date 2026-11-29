/**
 * Plan doświadczenia (SVG, bez three.js) – chemia kl. VII, lekcje `jak-opisac-doswiadczenie`,
 * `laboratorium-pierwsze-badanie`, `powtorka-chemia-i-laboratorium`.
 *
 * Cztery widoki (`widok`):
 *  - "plan": eksperyment z wariantu badawczego lekcji laboratoryjnej – czas rozpuszczania 5 g soli w 50 cm³ wody
 *    (20 °C) w trzech zlewkach: 1) grube kryształy bez mieszania – 240 s, 2) drobna sól bez mieszania – 135 s,
 *    3) drobna sól z mieszaniem bagietką – 32 s (liczby z tabeli lekcji). `porownaj` wybiera parę prób: niższy numer
 *    to próba kontrolna, wyższy – badawcza; pary 1–2 i 2–3 różnią się jedną rzeczą, para 1–3 dwiema (wniosek
 *    niemożliwy). Karta eksperymentu prowadzi przez etapy: problem → hipoteza → próby → obserwacje → wniosek
 *    (`etap` 1–5; uczeń może też stuknąć numer etapu w scenie – to lokalny wybór, wraca do `etap` przy zmianie kroku).
 *    „Start” uruchamia pomiar: czas przyspieszony 50 razy (240 s = 4,8 s), stopery stają na wynikach z tabeli.
 *  - "rozdzielanie": rozdzielanie mieszaniny soli i piasku z lekcji laboratoryjnej, `etap` 1–4: odważenie 10,0 g,
 *    rozpuszczanie w zlewce z bagietką (40 cm³ wody), sączenie (statyw, lejek z sączkiem, kolba stożkowa, przelewanie
 *    po bagietce), odparowanie (parownica, trójnóg z siatką, palnik – ogrzewanie wyłączone przed wyschnięciem,
 *    okulary ochronne). „Start” pokazuje przebieg etapu (ok. 4 s), na końcu – obserwacja z karty obserwacji lekcji.
 *    `drobiny` – lupa z modelem drobinowym (woda niebieska, drobiny soli fioletowe i zielone, ziarno piasku brązowe;
 *    w etapie 1 – zwykłe powiększenie kryształków i ziarenek).
 *  - "lavoisier": doświadczenie Lavoisiera (lekcja `od-alchemii-do-nauki`) – zamknięte naczynie z 10,00 g cyny i 15,00 g
 *    powietrza na wadze szalkowej; „Start” – prażenie: metal pokrywa się nalotem, tabela mas: metal 10,00 → 12,70 g,
 *    powietrze 15,00 → 12,30 g, razem 25,00 g przed i po (masy liczone z Sn → SnO₂), belka wagi stoi poziomo.
 *    Ogrzewanie na wadze jest umowne (Lavoisier ważył naczynie przed prażeniem i po nim). `flogiston` – porównanie
 *    z przewidywaniem teorii flogistonu.
 *  - "sortuj": zdania z doświadczenia – uczeń stuka rubrykę „Obserwacje” albo „Wnioski”; zły wybór mówi dlaczego.
 *    `zestaw`: "sol-kreda" (jak-opisac), "piasek-sol" (laboratorium), "powtorka". `podpowiedz` – dwie pytania-wskazówki.
 *
 * Elementy (id → YAML `parts`):
 *   plan:          "proba-1", "proba-2", "proba-3", "stoper", "stale", "karta";
 *   rozdzielanie:  "waga", "mieszanina", "zlewka", "bagietka", "statyw", "lejek", "bibula", "kolba", "osad",
 *                  "przesacz", "parownica", "trojnog", "palnik", "okulary", "lupa";
 *   lavoisier:     "waga-szalkowa", "naczynie", "metal", "odwazniki", "tabela";
 *   sortuj:        "zdanie", "obserwacje", "wnioski".
 * Stan (`params` / `state` / `controls`):
 *   widok       "plan" | "rozdzielanie" | "sortuj" | "lavoisier"         (domyślnie "plan")
 *   porownaj    "1-2" | "2-3" | "1-3" | "brak"                          ("brak")
 *   etap        plan: 1–5, rozdzielanie: 1–4                            (plan 1, rozdzielanie 1)
 *   wyniki      true – bez uruchamiania pokaż stan po pomiarze / po etapie (false)
 *   drobiny     lupa z modelem drobinowym (rozdzielanie)               (false)
 *   zestaw      "sol-kreda" | "piasek-sol" | "powtorka"                 ("sol-kreda")
 *   podpowiedz  pytania-wskazówki pod zdaniem (sortuj)                  (false)
 *   flogiston   napis z przewidywaniem teorii flogistonu (lavoisier)    (false)
 * W „Odkrywaj” wybór elementu z innego etapu rozdzielania przestawia `etap` (`setValue`) – w takim osadzeniu `etap`
 * MUSI być w `controls`; element „lupa” włącza `drobiny` – wtedy także `drobiny` w `controls`; element z innego widoku
 * przestawia `widok` – osadzenie z częściami kilku widoków MUSI mieć `widok` w `controls`.
 */
import { useEffect, useState, type ReactNode } from "react";
import { SvgPart, SvgStage, smooth, useScene, useSceneValue } from "../kit";
import { Guzik, napisGuzika, usePlay } from "../biologia/kosc-laboratorium-wspolne";
import { C, FONT, clamp, fmt, kolorPierwiastka, losowe, useElementSize, viewWidth } from "./svg-wspolne";
import { Bagietka, KolbaStozkowa, Lejek, M, Palnik, Parownica, StatywLab, Trojnog, Waga, Zlewka150, podziel } from "./piktogramy-i-szklo-wspolne";

const H = 460;
const FS = 17;

function Tekst({ x, y, lines, size = FS, color = C.text, weight = 400, anchor = "start", lh = 1.22 }: { x: number; y: number; lines: string[]; size?: number; color?: string; weight?: number; anchor?: "start" | "middle" | "end"; lh?: number }) {
  return (
    <text x={x} y={y} fontSize={size} fill={color} fontWeight={weight} fontFamily={FONT} textAnchor={anchor} pointerEvents="none">
      {lines.map((l, i) => (
        <tspan key={i} x={x} dy={i === 0 ? 0 : size * lh}>
          {l}
        </tspan>
      ))}
    </text>
  );
}

/** Akapity zawinięte do szerokości – zwraca rysunek i wysokość. */
function akapity(x: number, y: number, ps: { t: string; c?: string; w?: number }[], maxCh: number, size = FS, lh = 1.22) {
  let yy = y;
  const out: ReactNode[] = [];
  ps.forEach((p, i) => {
    const lines = podziel(p.t, maxCh);
    out.push(<Tekst key={i} x={x} y={yy} lines={lines} size={size} color={p.c ?? C.text} weight={p.w ?? 400} lh={lh} />);
    yy += lines.length * size * lh + size * 0.45;
  });
  return { el: <g>{out}</g>, h: yy - y };
}

function Przycisk({ x, y, w, h, label, onClick, children }: { x: number; y: number; w: number; h: number; label: string; onClick: () => void; children?: ReactNode }) {
  return (
    <g
      role="button"
      tabIndex={0}
      aria-label={label}
      style={{ cursor: "pointer" }}
      onClick={(e) => {
        e.stopPropagation();
        onClick();
      }}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onClick();
        }
      }}
    >
      <rect x={x} y={y} width={w} height={h} fill="transparent" />
      {children}
    </g>
  );
}

/** Ikona stopera (środek tarczy w (x, y)). */
function Stoper({ x, y, r = 9, kat = 0, on = false }: { x: number; y: number; r?: number; kat?: number; on?: boolean }) {
  const a = (kat * Math.PI) / 180;
  return (
    <g pointerEvents="none">
      <rect x={x - 2.5} y={y - r - 5} width={5} height={4} rx={1} fill={C.muted} />
      <circle cx={x} cy={y} r={r} fill="none" stroke={on ? C.accent : C.muted} strokeWidth={2} />
      <line x1={x} y1={y} x2={x + Math.sin(a) * r * 0.75} y2={y - Math.cos(a) * r * 0.75} stroke={on ? C.accent : C.muted} strokeWidth={2} strokeLinecap="round" />
    </g>
  );
}

/* ═════════════════════════ widok: plan eksperymentu ═════════════════════════ */

const PROBY = [
  { n: 1, czas: 240, grube: true, miesz: false, opis: ["grube kryształy", "bez mieszania"] },
  { n: 2, czas: 135, grube: false, miesz: false, opis: ["drobna sól", "bez mieszania"] },
  { n: 3, czas: 32, grube: false, miesz: true, opis: ["drobna sól", "z mieszaniem"] },
];
const SPEED = 50; // 1 s animacji = 50 s pomiaru
const DUR_PLAN = 240 / SPEED;
const ETAPY = ["Problem", "Hipoteza", "Próby", "Obserwacje", "Wniosek"];
const ETAPY_PELNE = ["Problem (pytanie badawcze)", "Hipoteza", "Próba kontrolna i badawcza", "Obserwacje i pomiary", "Wniosek"];
const PARY: Record<string, { a: number; b: number; zmiana: string; dwie: boolean }> = {
  "1-2": { a: 0, b: 1, zmiana: "rozdrobnienie soli", dwie: false },
  "2-3": { a: 1, b: 2, zmiana: "mieszanie", dwie: false },
  "1-3": { a: 0, b: 2, zmiana: "rozdrobnienie i mieszanie", dwie: true },
};

/** Kryształki soli w zlewce (powtarzalne położenie): grube – 5 dużych, drobna – 16 małych. */
function krysztalki(grube: boolean, seed: number, w: number) {
  const rnd = losowe(seed);
  const n = grube ? 5 : 16;
  return Array.from({ length: n }, () => ({ x: (rnd() - 0.5) * w * 0.7, y: -4 - rnd() * (grube ? 6 : 5), a: rnd() * 40 - 20, s: grube ? 9 + rnd() * 3 : 3.2 + rnd() * 1.6 }));
}

function Plan({ W, motion }: { W: number; motion: boolean }) {
  const scene = useScene();
  const porV = String(useSceneValue("porownaj", "brak"));
  const para = PARY[porV] ?? null;
  const etapV = clamp(Math.round(Number(useSceneValue("etap", 1)) || 1), 1, 5);
  const wyniki = !!useSceneValue("wyniki", false);
  const etapKey = `${etapV}|${scene.step}`;
  const [wybor, setWybor] = useState<{ k: string; e: number } | null>(null);
  const etap = wybor && wybor.k === etapKey ? wybor.e : etapV;
  const play = usePlay(`plan|${porV}|${wyniki}|${scene.step}`, DUR_PLAN, motion);
  const t = play.faza === "idle" ? (wyniki ? DUR_PLAN : 0) : play.t;
  const tr = t * SPEED;
  const biegnie = play.faza === "run";
  const waski = W < 600;

  /* ── układ ── */
  const LW = waski ? W : Math.round(W * 0.54);
  const bw = waski ? 70 : Math.min(84, LW / 3 - 34);
  const bh = bw * 1.05;
  const yTag = waski ? 44 : 72;
  const yNr = waski ? 64 : 96;
  const yTop = waski ? 74 : 112;
  const yBase = yTop + bh;
  const yOpis = yBase + (waski ? 20 : 26);
  const yStop = yOpis + (waski ? 42 : 50);
  const cxs = PROBY.map((_, i) => (LW * (i + 0.5)) / 3);
  const fsOpis = waski ? 15.5 : 16;

  const wybrane = para ? [para.a, para.b] : [0, 1, 2];
  const skonczona = (i: number) => tr >= PROBY[i]!.czas - 1e-6;
  const wszystkieSkonczone = wybrane.every(skonczona);

  /* ── treść karty ── */
  const RX = waski ? 14 : LW + 18;
  const RW = waski ? W - 28 : W - RX - 14;
  const maxCh = Math.max(20, Math.floor(RW / (FS * 0.5)));
  let tresc: { t: string; c?: string; w?: number }[] = [];
  if (etap === 1) tresc = [{ t: "Jak rozdrobnienie soli i mieszanie wpływają na czas jej rozpuszczania w wodzie?", w: 600 }];
  else if (etap === 2) tresc = [{ t: "Drobna sól rozpuści się szybciej niż grube kryształy, a mieszanie jeszcze bardziej skróci ten czas.", w: 600 }, { t: "To przypuszczenie – sprawdzi je pomiar.", c: C.muted }];
  else if (etap === 3) {
    if (!para) tresc = [{ t: "Wybierz dwie próby do porównania. Dobra para różni się tylko jedną rzeczą.", c: C.muted }];
    else {
      const A = PROBY[para.a]!;
      const B = PROBY[para.b]!;
      tresc = [
        { t: `Kontrolna: próba ${A.n} (${A.opis.join(", ")}).`, c: C.cold },
        { t: `Badawcza: próba ${B.n} (${B.opis.join(", ")}).`, c: C.accent },
        para.dwie ? { t: `Zmieniam aż dwie rzeczy: ${para.zmiana}!`, c: C.plus, w: 700 } : { t: `Zmieniam tylko: ${para.zmiana}.`, w: 700 },
      ];
    }
  } else if (etap === 4) {
    if (!wybrane.some(skonczona)) tresc = [{ t: "Uruchom pomiar (Start) i patrz na stopery.", c: C.muted }];
    else
      tresc = [
        ...wybrane.map((i) => ({
          t: skonczona(i) ? `Próba ${PROBY[i]!.n}: kryształki zniknęły po ${PROBY[i]!.czas} s.` : `Próba ${PROBY[i]!.n}: kryształki jeszcze widać…`,
          c: skonczona(i) ? C.text : C.muted,
        })),
        { t: "Ciecz w zlewkach jest klarowna i bezbarwna.", c: C.muted },
      ];
  } else {
    if (!wszystkieSkonczone) tresc = [{ t: "Najpierw pomiar, potem wniosek.", c: C.muted }];
    else if (!para) tresc = [{ t: "Porównuj pary, które różnią się jedną rzeczą: próbę 1 z 2 i próbę 2 z 3.", c: C.muted }];
    else if (para.dwie)
      tresc = [
        { t: "Czas spadł z 240 s do 32 s, ale zmieniły się dwie rzeczy naraz.", w: 600 },
        { t: "Nie wiadomo, ile dało rozdrobnienie, a ile mieszanie.", c: C.plus, w: 600 },
      ];
    else {
      const A = PROBY[para.a]!;
      const B = PROBY[para.b]!;
      tresc = [
        { t: `${para.zmiana === "mieszanie" ? "Mieszanie" : "Rozdrobnienie"} skraca czas rozpuszczania soli: ${A.czas} s → ${B.czas} s.`, w: 600, c: C.accent },
        { t: "Ta część hipotezy się potwierdziła.", c: C.muted },
      ];
    }
  }

  const btn = napisGuzika(play.faza, "Start", "Od nowa");
  const naStart = () => play.toggle();

  /* ── rysunek ── */
  const yChips = waski ? 254 : 22;
  const yTresc = waski ? 300 : 22 + 5 * 44 + 30;
  const tr2 = akapity(RX, yTresc, tresc, waski ? Math.floor((W - 28) / (16.5 * 0.5)) : maxCh, waski ? 16.5 : FS);

  return (
    <g>
      {/* stałe warunki */}
      <SvgPart id="stale" anchor={[waski ? W - 22 : LW - 18, waski ? 16 : 26]}>
        <text x={14} y={waski ? 22 : 34} fontSize={waski ? 15 : 16} fontFamily={FONT} fill={C.muted}>
          Stałe: <tspan fill={C.text}>5 g soli · 50 cm³ wody · 20 °C</tspan>
        </text>
      </SvgPart>

      {/* trzy próby */}
      {PROBY.map((p, i) => {
        const cx = cxs[i]!;
        const wyb = wybrane.includes(i);
        const rola = para ? (i === para.a ? "kontrolna" : i === para.b ? "badawcza" : "") : "";
        const frac = clamp(tr / p.czas, 0, 1);
        const kr = krysztalki(p.grube, 11 + i * 7, bw);
        const kat = biegnie && frac < 1 && p.miesz ? Math.sin(t * 9) * 9 : 6;
        return (
          <g key={p.n} opacity={wyb ? 1 : 0.32}>
            {rola && (
              <text x={clamp(cx, 68, LW - 68)} y={yTag} textAnchor="middle" fontSize={waski ? 15 : 16} fontWeight={600} fontFamily={FONT} fill={rola === "kontrolna" ? C.cold : C.accent} pointerEvents="none">
                {`próba ${rola}`}
              </text>
            )}
            <SvgPart id={`proba-${p.n}`} anchor={[cx + bw / 2 + 10, yTop + 6]}>
              <rect x={cx - bw / 2 - 12} y={yNr - 20} width={bw + 24} height={yOpis + 24 - yNr + 20} fill="transparent" />
              <text x={cx} y={yNr} textAnchor="middle" fontSize={waski ? 16.5 : 18} fontWeight={700} fontFamily={FONT} fill={C.text}>
                {`Próba ${p.n}`}
              </text>
              <g transform={`translate(${cx} ${yBase})`}>
                <Zlewka150 w={bw} h={bh} poziom={0.48} />
                {frac < 1 &&
                  kr.map((k, j) => {
                    const s = k.s * (1 - smooth(frac)) ** 0.6;
                    return s > 0.4 ? <rect key={j} x={k.x - s / 2} y={k.y - s / 2 - 2} width={s} height={s} fill={M.sol} opacity={0.92} transform={`rotate(${k.a} ${k.x} ${k.y - 2})`} /> : null;
                  })}
                {p.miesz && (
                  <g transform={`rotate(${kat} 0 ${-bh * 0.55})`}>
                    <Bagietka x1={0} y1={-6} x2={0} y2={-bh - 18} />
                  </g>
                )}
              </g>
              <Tekst x={cx} y={yOpis} anchor="middle" lines={p.opis} size={fsOpis} color={C.muted} lh={1.15} />
            </SvgPart>
          </g>
        );
      })}

      {/* stopery */}
      <SvgPart id="stoper" anchor={[cxs[2]! + 44, yStop - 8]}>
        {PROBY.map((p, i) => {
          const cx = cxs[i]!;
          const czas = Math.min(tr, p.czas);
          const kon = tr >= p.czas - 1e-6 && t > 0;
          return (
            <g key={p.n} opacity={wybrane.includes(i) ? 1 : 0.32}>
              <rect x={cx - 52} y={yStop - 26} width={104} height={36} fill="transparent" />
              <Stoper x={cx - 30} y={yStop - 7} kat={(czas / 60) * 360} on={kon} />
              <text x={cx - 14} y={yStop} fontSize={waski ? 18 : 20} fontWeight={700} fontFamily={FONT} fill={kon ? C.accent : C.text} style={{ fontVariantNumeric: "tabular-nums" }}>
                {`${Math.round(czas)} s`}
              </text>
            </g>
          );
        })}
      </SvgPart>

      {/* karta eksperymentu: etapy */}
      <SvgPart id="karta" anchor={waski ? [W - 22, yChips - 14] : [W - 22, yChips + 4]}>
        {waski ? (
          <g>
            <line x1={30} y1={yChips} x2={30 + 4 * 44} y2={yChips} stroke={C.line} strokeWidth={2} />
            {ETAPY.map((nazwa, i) => {
              const n = i + 1;
              const on = n === etap;
              return (
                <Przycisk key={nazwa} x={30 + i * 44 - 21} y={yChips - 21} w={42} h={42} label={`Etap ${n}: ${nazwa}`} onClick={() => setWybor({ k: etapKey, e: n })}>
                  <circle cx={30 + i * 44} cy={yChips} r={16} fill={on ? C.accent : n < etap ? "rgba(255,255,255,0.14)" : C.ink} stroke={on ? C.accent : C.muted} strokeWidth={1.6} />
                  <text x={30 + i * 44} y={yChips + 6} textAnchor="middle" fontSize={16} fontWeight={700} fontFamily={FONT} fill={on ? C.ink : C.text} pointerEvents="none">
                    {n}
                  </text>
                </Przycisk>
              );
            })}
            <text x={30 + 4 * 44 + 30} y={yChips + 6} fontSize={18} fontWeight={700} fontFamily={FONT} fill={C.accent} pointerEvents="none">
              {ETAPY[etap - 1]}
            </text>
          </g>
        ) : (
          <g>
            {ETAPY_PELNE.map((nazwa, i) => {
              const n = i + 1;
              const on = n === etap;
              const y = yChips + i * 44;
              return (
                <Przycisk key={nazwa} x={RX} y={y} w={RW} h={36} label={`Etap ${n}: ${nazwa}`} onClick={() => setWybor({ k: etapKey, e: n })}>
                  <rect x={RX} y={y} width={RW} height={36} rx={18} fill={on ? "rgba(200,242,87,0.12)" : C.panel} stroke={on ? C.accent : C.line} strokeWidth={on ? 2 : 1} />
                  <circle cx={RX + 18} cy={y + 18} r={12} fill={on ? C.accent : n < etap ? "rgba(255,255,255,0.14)" : C.ink} stroke={on ? C.accent : C.muted} strokeWidth={1.4} />
                  <text x={RX + 18} y={y + 23} textAnchor="middle" fontSize={14} fontWeight={700} fontFamily={FONT} fill={on ? C.ink : C.text} pointerEvents="none">
                    {n}
                  </text>
                  <text x={RX + 40} y={y + 24} fontSize={16} fontWeight={on ? 700 : 500} fontFamily={FONT} fill={on ? C.accent : n < etap ? C.text : C.muted} pointerEvents="none">
                    {nazwa}
                  </text>
                  {i < 4 && <path d={`M${RX + 18},${y + 36} L${RX + 18},${y + 44}`} stroke={C.line} strokeWidth={2} />}
                </Przycisk>
              );
            })}
          </g>
        )}
        {tr2.el}
      </SvgPart>

      <Guzik x={14} y={waski ? H - 56 : H - 66} w={waski ? 150 : 170} h={waski ? 48 : 52} fs={19} label={btn} onClick={naStart} />
      {!waski && (
        <text x={14} y={yStop + 34} fontSize={15} fontFamily={FONT} fill={C.muted} pointerEvents="none">
          czas przyspieszony 50 razy
        </text>
      )}
    </g>
  );
}

/* ═════════════════════════ widok: rozdzielanie mieszaniny ═════════════════════════ */

const DUR_ROZ = 4.2;
const ETAPY_ROZ = ["odważenie próbki", "rozpuszczanie w zlewce", "sączenie", "odparowanie przesączu"];
const OBSERWACJE = [
  "Mieszanina jest niejednorodna – widać białe kryształki soli i ciemniejsze ziarenka piasku.",
  "Białe kryształki zniknęły; ciecz jest lekko mętna, a ziarenka piasku opadają na dno.",
  "Na bibule został wilgotny piasek (osad). Do kolby spłynęła klarowna, bezbarwna ciecz (przesącz).",
  "Unosiła się para wodna, cieczy ubywało, aż na dnie został biały, krystaliczny osad (sól).",
];
const ETAP_CZESCI: Record<string, number> = {
  waga: 1,
  mieszanina: 1,
  zlewka: 2,
  bagietka: 2,
  statyw: 3,
  lejek: 3,
  bibula: 3,
  kolba: 3,
  osad: 3,
  przesacz: 3,
  parownica: 4,
  trojnog: 4,
  palnik: 4,
  okulary: 4,
};

/** Model drobinowy w lupie: współrzędne w kole o promieniu 1. */
function Lupa({ cx, cy, r, etap, p }: { cx: number; cy: number; r: number; etap: number; p: number }) {
  const id = `lupa-clip-${Math.round(cx)}-${Math.round(cy)}`;
  const rnd = losowe(7);
  const woda = Array.from({ length: 30 }, () => ({ x: rnd() * 2 - 1, y: rnd() * 2 - 1, v: 0.6 + rnd() * 0.8 }));
  const rozp = Array.from({ length: 12 }, () => ({ x: rnd() * 1.6 - 0.8, y: rnd() * 1.2 - 0.75 }));
  // kryształek (siatka 4 × 3, na zmianę dwa rodzaje drobin)
  const siatka = Array.from({ length: 12 }, (_, k) => ({ x: -0.42 + (k % 4) * 0.2, y: 0.32 + Math.floor(k / 4) * 0.18, typ: (k + Math.floor(k / 4)) % 2 }));
  const ion = (x: number, y: number, typ: number, key: string | number) => (
    <circle key={key} cx={x * r} cy={y * r} r={(typ ? 0.085 : 0.065) * r} fill={kolorPierwiastka(typ ? "Cl" : "Na")} stroke={C.ink} strokeWidth={0.8} />
  );
  const ziarno = (x: number, y: number, s: number, key: string | number) => (
    <path key={key} d={`M${(x - 0.3 * s) * r},${(y - 0.12 * s) * r} L${(x - 0.05 * s) * r},${(y - 0.26 * s) * r} L${(x + 0.3 * s) * r},${(y - 0.15 * s) * r} L${(x + 0.34 * s) * r},${(y + 0.14 * s) * r} L${(x + 0.02 * s) * r},${(y + 0.27 * s) * r} L${(x - 0.33 * s) * r},${(y + 0.12 * s) * r} Z`} fill={M.piasek} stroke="#8d7444" strokeWidth={1} />
  );
  let tresc: ReactNode;
  if (etap === 1) {
    const r2 = losowe(3);
    tresc = (
      <g>
        {Array.from({ length: 5 }, (_, k) => {
          const x = r2() * 1.2 - 0.6;
          const y = r2() * 1.1 - 0.55;
          const s = 0.22 * r;
          return <rect key={`k${k}`} x={x * r - s / 2} y={y * r - s / 2} width={s} height={s} fill={M.sol} opacity={0.9} transform={`rotate(${k * 23} ${x * r} ${y * r})`} />;
        })}
        {Array.from({ length: 6 }, (_, k) => ziarno(r2() * 1.3 - 0.65, r2() * 1.2 - 0.6, 0.55, `z${k}`))}
      </g>
    );
  } else if (etap === 2) {
    const e = smooth(clamp(p, 0, 1));
    tresc = (
      <g>
        {woda.map((d, k) => (
          <circle key={`w${k}`} cx={d.x * r} cy={d.y * r} r={0.05 * r} fill={M.cieczBrzeg} />
        ))}
        {ziarno(0.35, 0.62, 1.2, "piasek")}
        {siatka.map((s, k) => ion(s.x + (rozp[k]!.x - s.x) * e, s.y + (rozp[k]!.y - s.y) * e, s.typ, `i${k}`))}
      </g>
    );
  } else if (etap === 3) {
    const sh = 1.15 * smooth(clamp(p, 0, 1));
    tresc = (
      <g>
        {/* włókna bibuły z porami */}
        {[-0.05, 0.1, 0.25].map((y, k) => (
          <g key={`b${k}`}>
            {[-1, -0.45, 0.1, 0.62].map((x0, j) => (
              <rect key={j} x={(x0 + (k % 2) * 0.18) * r} y={y * r} width={0.36 * r} height={0.07 * r} rx={0.03 * r} fill={M.bibula} opacity={0.75} />
            ))}
          </g>
        ))}
        {woda.slice(0, 18).map((d, k) => {
          const y = d.y * 0.6 - 0.45 + sh * d.v;
          return <circle key={`w${k}`} cx={d.x * r} cy={y * r} r={0.05 * r} fill={M.cieczBrzeg} />;
        })}
        {rozp.slice(0, 8).map((d, k) => ion(d.x, d.y * 0.5 - 0.45 + sh * (0.8 + (k % 3) * 0.2), k % 2, `i${k}`))}
        {ziarno(-0.15, -0.22, 1.1, "piasek")}
      </g>
    );
  } else {
    const e = smooth(clamp(p, 0, 1));
    tresc = (
      <g>
        {woda.map((d, k) => {
          const y = d.y - e * (1.2 + d.v);
          return <circle key={`w${k}`} cx={d.x * r} cy={y * r} r={0.05 * r} fill={M.cieczBrzeg} />;
        })}
        {siatka.map((s, k) => ion(rozp[k]!.x + (s.x - rozp[k]!.x) * e, rozp[k]!.y + (s.y - rozp[k]!.y) * e, s.typ, `i${k}`))}
      </g>
    );
  }
  return (
    <g>
      <defs>
        <clipPath id={id}>
          <circle cx={0} cy={0} r={r} />
        </clipPath>
      </defs>
      <g transform={`translate(${cx} ${cy})`}>
        <circle cx={0} cy={0} r={r} fill="#0d0c20" />
        <g clipPath={`url(#${id})`}>{tresc}</g>
        <circle cx={0} cy={0} r={r} fill="none" stroke={C.muted} strokeWidth={3} />
      </g>
    </g>
  );
}

/** Para nad parownicą (umowne smugi). */
function Para({ x, y, t, sila }: { x: number; y: number; t: number; sila: number }) {
  if (sila <= 0.02) return null;
  return (
    <g fill="none" stroke="rgba(220,230,255,0.5)" strokeWidth={2} strokeLinecap="round" opacity={sila} pointerEvents="none">
      {[-14, 0, 14].map((dx, k) => {
        const f = (t * 0.9 + k * 0.33) % 1;
        const yy = y - 6 - f * 26;
        return <path key={k} d={`M${x + dx},${yy} q6,-6 0,-12 q-6,-6 0,-12`} opacity={1 - f} />;
      })}
    </g>
  );
}

function Okulary({ x, y }: { x: number; y: number }) {
  return (
    <g pointerEvents="none">
      <rect x={x} y={y - 12} width={20} height={14} rx={6} fill="none" stroke={C.accent} strokeWidth={2.2} />
      <rect x={x + 24} y={y - 12} width={20} height={14} rx={6} fill="none" stroke={C.accent} strokeWidth={2.2} />
      <path d={`M${x + 20},${y - 6} L${x + 24},${y - 6}`} stroke={C.accent} strokeWidth={2.2} />
    </g>
  );
}

function Rozdzielanie({ W, motion }: { W: number; motion: boolean }) {
  const scene = useScene();
  const etapV = clamp(Math.round(Number(useSceneValue("etap", 1)) || 1), 1, 4);
  const wyniki = !!useSceneValue("wyniki", false);
  const drobinyV = !!useSceneValue("drobiny", false);
  const active = scene.active;
  const etapCzesci = active ? ETAP_CZESCI[active] : undefined;
  useEffect(() => {
    if (etapCzesci && etapCzesci !== etapV) scene.setValue("etap", etapCzesci);
    if (active === "lupa" && !drobinyV) scene.setValue("drobiny", true);
  }, [active]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => {
    if (etapCzesci && etapCzesci !== etapV) scene.setActive(null);
  }, [etapV]); // eslint-disable-line react-hooks/exhaustive-deps
  const etap = etapCzesci ?? etapV;
  const drobiny = drobinyV || active === "lupa";

  const play = usePlay(`roz|${etap}|${wyniki}|${scene.step}`, DUR_ROZ, motion);
  // wybrany osad / przesącz widać dopiero po sączeniu – pokaż wtedy stan po etapie
  const wymus = wyniki || active === "osad" || active === "przesacz";
  const t = play.faza === "idle" ? (wymus ? DUR_ROZ : 0) : play.t;
  const p = t / DUR_ROZ;
  const koniec = p >= 1 - 1e-6;
  const waski = W < 600;

  /* ── układ: aparatura w ramce (ax0…ax1, ay0…ay1), lupa z prawej ── */
  const lupaR = waski ? 58 : 84;
  const lupaX = W - lupaR - (waski ? 12 : 26);
  const lupaY = waski ? 72 + lupaR : 70 + lupaR;
  const ax0 = 10;
  const ax1 = drobiny ? lupaX - lupaR - (waski ? 0 : 20) : W - 10;
  const ay1 = waski ? H - 150 : H - 130; // stół
  const maxCh = Math.floor((W - 28) / (16.5 * 0.5));

  // lokalne wymiary zestawów (szer., wys.) – dobór skali
  const ROZM: Record<number, [number, number]> = { 1: [200, 120], 2: [190, 216], 3: [250, 230], 4: [130, 150] };
  const [lw, lh] = ROZM[etap]!;
  const k = Math.min((ax1 - ax0) / lw, (ay1 - (waski ? 52 : 60)) / lh, waski ? 1.25 : 1.6);
  const ox = (ax0 + ax1) / 2;
  const tr = (x: number, y: number, s = 1) => `translate(${ox + x * k} ${ay1 + y * k}) scale(${k * s})`;
  const at = (x: number, y: number): [number, number] => [ox + x * k, ay1 + y * k];

  let rys: ReactNode = null;
  if (etap === 1) {
    const e = smooth(clamp((p - 0.12) / 0.88, 0, 1));
    const masa = 10 * e;
    const rnd = losowe(5);
    const kupka = Array.from({ length: 26 }, (_, j) => ({ x: (rnd() - 0.5) * 40, y: -rnd() * 8, sol: j % 2 === 0 }));
    rys = (
      <g>
        <SvgPart id="waga" anchor={at(-70, -30)}>
          <g transform={tr(0, 0, 2.1)}>
            <Waga odczyt={`${fmt(masa, 1)} g`} tare={p > 0.02 && p < 0.14} />
          </g>
        </SvgPart>
        <SvgPart id="mieszanina" anchor={at(36, -100)}>
          <g transform={tr(0, -34 * 2.1)}>
            <ellipse cx={0} cy={-6} rx={36} ry={6} fill={M.szkloTlo} stroke={M.szklo} strokeWidth={1.6} />
            <path d="M-36,-6 Q0,8 36,-6" fill="none" stroke={M.szklo} strokeWidth={1.6} />
            {kupka.slice(0, Math.round(26 * e)).map((d, j) =>
              d.sol ? <rect key={j} x={d.x - 2} y={d.y - 8} width={4} height={4} fill={M.sol} /> : <circle key={j} cx={d.x} cy={d.y - 6} r={2.2} fill={M.piasek} />,
            )}
          </g>
        </SvgPart>
      </g>
    );
  } else if (etap === 2) {
    const e = smooth(clamp(p / 0.85, 0, 1));
    const rnd = losowe(9);
    const sol = Array.from({ length: 9 }, () => ({ x: (rnd() - 0.5) * 44, y: -4 - rnd() * 5, a: rnd() * 40 }));
    const piasek = Array.from({ length: 22 }, () => ({ x: (rnd() - 0.5) * 50, y0: -6 - rnd() * 34, y1: -3 - rnd() * 5 }));
    const wir = play.faza === "run" ? Math.sin(t * 7) : 0;
    const mety = play.faza === "run" ? 0.1 * Math.sin(Math.PI * p) + 0.05 : koniec ? 0.06 : 0;
    rys = (
      <g>
        <SvgPart id="zlewka" anchor={at(48, -140)}>
          <g transform={tr(0, 0, 2.6)}>
            <Zlewka150 poziom={0.42} />
            {mety > 0 && <Zlewka150 poziom={0.42} ciecz={`rgba(201,169,106,${mety.toFixed(3)})`} podzialka={false} />}
            {sol.map((s, j) => {
              const sz = 4.5 * (1 - e);
              return sz > 0.3 ? <rect key={j} x={s.x - sz / 2} y={s.y - sz / 2} width={sz} height={sz} fill={M.sol} transform={`rotate(${s.a} ${s.x} ${s.y})`} /> : null;
            })}
            {piasek.map((g, j) => {
              const unos = play.faza === "run" ? Math.sin(Math.PI * Math.min(1, p * 1.1)) : 0;
              const y = g.y1 + (g.y0 - g.y1) * unos * 0.6;
              return <circle key={j} cx={g.x + wir * 3 * unos} cy={y} r={1.6} fill={M.piasek} />;
            })}
          </g>
        </SvgPart>
        <SvgPart id="bagietka" anchor={at(-30, -200)}>
          <g transform={tr(wir * 10, 0, 2.6)}>
            <Bagietka x1={4} y1={-5} x2={-16} y2={-82} />
          </g>
        </SvgPart>
      </g>
    );
  } else if (etap === 3) {
    // kolba na stole po prawej, statyw z pierścieniem, lejek nad kolbą, zlewka z lewej leje po bagietce
    const KX = 20;
    const pour = clamp(p / 0.6, 0, 1);
    const lejPoz = p < 0.6 ? 0.55 * smooth(Math.min(1, p / 0.15)) : 0.55 * (1 - smooth((p - 0.6) / 0.35));
    const kolbaPoz = 0.42 * smooth(clamp((p - 0.08) / 0.92, 0, 1));
    const kapie = play.faza === "run" && lejPoz > 0.02;
    const kropla = (t * 2.2) % 1;
    const LY = -62; // podstawa (układ) lejka nad stołem
    rys = (
      <g>
        <SvgPart id="statyw" anchor={at(KX - 120, -150)}>
          <g transform={tr(KX, 0)}>
            <StatywLab pretX={-120} px={0} pr={21} pierscien={LY - 70} wys={200} />
          </g>
        </SvgPart>
        <SvgPart id="kolba" anchor={at(KX + 38, -40)}>
          <g transform={tr(KX, 0)}>
            <KolbaStozkowa poziom={kolbaPoz} />
          </g>
        </SvgPart>
        {kapie && (
          <circle cx={ox + KX * k} cy={ay1 + (LY - 4 + kropla * 30) * k} r={2.2 * k} fill={M.cieczBrzeg} pointerEvents="none" />
        )}
        <SvgPart id="lejek" anchor={at(KX + 44, LY - 88)}>
          <g transform={tr(KX, LY)}>
            <Lejek saczek poziom={lejPoz} osad={smooth(pour)} />
          </g>
        </SvgPart>
        <SvgPart id="bibula" anchor={at(KX - 22, LY - 64)}>
          <rect x={ox + (KX - 26) * k} y={ay1 + (LY - 88) * k} width={52 * k} height={40 * k} fill="transparent" />
        </SvgPart>
        {/* zlewka przechylona nad lejkiem i bagietka (po sączeniu odstawiona) */}
        {!koniec && (
        <g transform={tr(KX - 55, LY - 102)}>
          <g transform={`rotate(${play.faza === "run" || play.faza === "pause" ? 8 + 24 * Math.sin(Math.PI * Math.min(1, pour)) : 8})`}>
            <g transform="scale(-1 1)">
              <Zlewka150 poziom={0.36 * (1 - pour)} w={46} h={50} podzialka={false} />
            </g>
          </g>
        </g>
        )}
        <g transform={tr(KX, LY)} pointerEvents="none">
          <Bagietka x1={-12} y1={-66} x2={-34} y2={-132} />
          {play.faza === "run" && pour < 1 && <line x1={-30} y1={-124} x2={-12} y2={-70} stroke={M.cieczBrzeg} strokeWidth={3} strokeLinecap="round" />}
        </g>
        {koniec && (
          <g>
            <SvgPart id="osad" anchor={at(KX + 64, LY - 60)}>
              <line x1={ox + (KX + 8) * k} y1={ay1 + (LY - 56) * k} x2={ox + (KX + 54) * k} y2={ay1 + (LY - 60) * k} stroke={C.muted} strokeWidth={1.2} />
              <text x={ox + (KX + 58) * k} y={ay1 + (LY - 55) * k} fontSize={16} fontWeight={600} fontFamily={FONT} fill={M.piasek}>
                osad
              </text>
            </SvgPart>
            <SvgPart id="przesacz" anchor={at(KX + 80, -14)}>
              <line x1={ox + (KX + 14) * k} y1={ay1 - 10 * k} x2={ox + (KX + 44) * k} y2={ay1 - 18 * k} stroke={C.muted} strokeWidth={1.2} />
              <text x={ox + (KX + 48) * k} y={ay1 - 13 * k} fontSize={16} fontWeight={600} fontFamily={FONT} fill={M.cieczBrzeg}>
                przesącz
              </text>
            </SvgPart>
          </g>
        )}
      </g>
    );
  } else {
    const ogien = p < 0.8 ? 1 : Math.max(0, 1 - (p - 0.8) / 0.06);
    const poz = 1 - smooth(clamp(p / 0.86, 0, 1));
    const osad = smooth(clamp((p - 0.55) / 0.45, 0, 1));
    const paruje = play.faza === "run" ? (ogien > 0 ? 1 : Math.max(0, 1 - (p - 0.86) / 0.1)) * Math.min(1, poz * 4) : 0;
    rys = (
      <g>
        <SvgPart id="palnik" anchor={at(-44, -50)}>
          <g transform={tr(0, 0, 0.88)}>
            <Palnik ogien={ogien * (play.faza === "idle" && !koniec ? 0 : 1)} />
          </g>
        </SvgPart>
        <SvgPart id="trojnog" anchor={at(52, -60)}>
          <g transform={tr(0, 0)}>
            <Trojnog />
          </g>
        </SvgPart>
        <SvgPart id="parownica" anchor={at(48, -112)}>
          <g transform={tr(0, -88)}>
            <Parownica poziom={0.85 * poz} osad={osad} />
          </g>
        </SvgPart>
        <g transform={tr(0, -112)}>
          <Para x={0} y={0} t={t} sila={paruje} />
        </g>
        <SvgPart id="okulary" anchor={[196, 52]}>
          <Okulary x={14} y={64} />
          <text x={66} y={64} fontSize={15.5} fontWeight={600} fontFamily={FONT} fill={C.accent}>
            okulary ochronne!
          </text>
        </SvgPart>
      </g>
    );
  }

  const btn = napisGuzika(play.faza, "Start", "Od nowa");
  const naStart = () => play.toggle();
  const obs = koniec ? podziel(`Obserwacja: ${OBSERWACJE[etap - 1]}`, maxCh) : [];

  return (
    <g>
      <text x={14} y={30} fontSize={waski ? 16 : 18} fontFamily={FONT} fill={C.muted} pointerEvents="none">
        {`Etap ${etap} z 4: `}
        <tspan fill={C.text} fontWeight={700}>
          {ETAPY_ROZ[etap - 1]}
        </tspan>
      </text>
      <line x1={10} y1={ay1 + 1} x2={drobiny ? ax1 : W - 10} y2={ay1 + 1} stroke={C.line} strokeWidth={2} />
      {rys}
      {drobiny && (
        <SvgPart id="lupa" anchor={[lupaX + lupaR * 0.72, lupaY - lupaR * 0.72]}>
          <Lupa cx={lupaX} cy={lupaY} r={lupaR} etap={etap} p={p} />
          <text x={lupaX} y={lupaY + lupaR + 22} textAnchor="middle" fontSize={15} fontFamily={FONT} fill={C.muted}>
            {etap === 1 ? "w powiększeniu" : "model drobinowy"}
          </text>
        </SvgPart>
      )}
      {obs.length > 0 && <Tekst x={14} y={ay1 + 26} lines={obs.slice(0, 3)} size={16.5} color={C.text} lh={1.2} />}
      <Guzik x={14} y={waski ? H - 54 : H - 62} w={waski ? 150 : 170} h={waski ? 46 : 50} fs={19} label={btn} onClick={naStart} />
    </g>
  );
}

/* ═════════════════════════ widok: doświadczenie Lavoisiera ═════════════════════════ */

// Model: 10,00 g cyny w zamkniętym naczyniu z 15,00 g powietrza. Po prażeniu cyna łączy się z tlenem (Sn → SnO₂,
// masy molowe 118,71 i 150,71 g/mol): 10,00 g · 150,71 / 118,71 = 12,70 g; z powietrza ubywa 2,70 g tlenu
// (15 g powietrza zawiera ok. 3,5 g tlenu – wystarczy). Masa zawartości zamkniętego naczynia: 25,00 g przed i po.
const DUR_LAV = 4;
const METAL0 = 10;
const METAL1 = Math.round(((METAL0 * 150.71) / 118.71) * 100) / 100;
const POW0 = 15;

function Lavoisier({ W, motion }: { W: number; motion: boolean }) {
  const scene = useScene();
  const wyniki = !!useSceneValue("wyniki", false);
  const flogiston = !!useSceneValue("flogiston", false);
  const play = usePlay(`lav|${wyniki}|${scene.step}`, DUR_LAV, motion);
  const t = play.faza === "idle" ? (wyniki ? DUR_LAV : 0) : play.t;
  const p = t / DUR_LAV;
  const e = smooth(clamp((p - 0.1) / 0.8, 0, 1));
  const grzeje = play.faza === "run" && p < 0.92;
  const waski = W < 600;

  const cx = waski ? W / 2 : W * 0.3;
  const L = waski ? Math.min(300, W * 0.64) : Math.min(300, W * 0.42);
  const py = waski ? 70 : 92; // oś belki
  const ph = waski ? 110 : 150; // wysokość zawieszenia szalek
  const xl = cx - L / 2;
  const xr = cx + L / 2;
  const yPan = py + ph;
  const kr = waski ? 26 : 32; // promień kolby
  const masaMetalu = METAL0 + (METAL1 - METAL0) * e;
  const masaPow = POW0 - (METAL1 - METAL0) * e;

  const Szalka = ({ x }: { x: number }) => (
    <g>
      {[-34, 0, 34].map((dx) => (
        <line key={dx} x1={x} y1={py + 4} x2={x + dx * 1.2} y2={yPan - 4} stroke={C.muted} strokeWidth={1.2} />
      ))}
      <path d={`M${x - 46},${yPan - 4} Q${x},${yPan + 10} ${x + 46},${yPan - 4} Z`} fill={M.metal} stroke={M.metalCiemny} strokeWidth={1.2} />
    </g>
  );

  // tabela
  const TX = waski ? 14 : W * 0.56;
  const TY = waski ? yPan + 54 : 70;
  const kol = waski ? [TX, TX + 150, TX + 260] : [TX, TX + 128, TX + 214];
  const wiersz = (y: number, a: string, b: string, c: string, kolor: string = C.text, wg = 500) => (
    <g key={a} pointerEvents="none">
      <text x={kol[0]} y={y} fontSize={16.5} fontFamily={FONT} fill={kolor} fontWeight={wg}>
        {a}
      </text>
      <text x={kol[1]} y={y} fontSize={16.5} fontFamily={FONT} fill={kolor} fontWeight={wg} style={{ fontVariantNumeric: "tabular-nums" }}>
        {b}
      </text>
      <text x={kol[2]} y={y} fontSize={16.5} fontFamily={FONT} fill={kolor} fontWeight={wg} style={{ fontVariantNumeric: "tabular-nums" }}>
        {c}
      </text>
    </g>
  );
  const po = (v: number) => (t > 0 ? `${fmt(v, 2)} g` : "?");
  const btn = napisGuzika(play.faza, "Start", "Od nowa");

  return (
    <g>
      {/* waga szalkowa: belka stoi poziomo, bo masa zamkniętego naczynia się nie zmienia */}
      <SvgPart id="waga-szalkowa" anchor={[cx + 18, py - 26]}>
        <rect x={cx - 40} y={yPan + 34} width={80} height={10} rx={3} fill={M.metalCiemny} />
        <line x1={cx} y1={py} x2={cx} y2={yPan + 34} stroke={M.metal} strokeWidth={5} />
        <line x1={xl} y1={py} x2={xr} y2={py} stroke={M.metal} strokeWidth={5} strokeLinecap="round" />
        <circle cx={cx} cy={py} r={6} fill={M.metalCiemny} stroke={M.metal} strokeWidth={2} />
        <path d={`M${cx - 16},${py - 30} A22,22 0 0 1 ${cx + 16},${py - 30}`} fill="none" stroke={C.muted} strokeWidth={1.4} />
        <line x1={cx} y1={py} x2={cx} y2={py - 36} stroke={C.accent} strokeWidth={2.4} strokeLinecap="round" />
        <Szalka x={xl} />
        <Szalka x={xr} />
      </SvgPart>
      {/* palnik pod lewą szalką (umownie) */}
      {grzeje && (
        <g opacity={0.9} pointerEvents="none">
          <path d={`M${xl - 8},${yPan + 30} C${xl - 10},${yPan + 16} ${xl - 4},${yPan + 10} ${xl},${yPan + 6} C${xl + 4},${yPan + 10} ${xl + 10},${yPan + 16} ${xl + 8},${yPan + 30} Z`} fill={M.plomien} opacity={0.75} />
        </g>
      )}
      <SvgPart id="naczynie" anchor={[xl + kr + 12, yPan - 2 * kr - 30]}>
        <g transform={`translate(${xl} ${yPan - 4})`}>
          <circle cx={0} cy={-kr} r={kr} fill={M.szkloTlo} stroke={grzeje ? M.plomien : M.szklo} strokeWidth={2.2} />
          <rect x={-6} y={-2 * kr - 26} width={12} height={28} fill={M.szkloTlo} stroke={grzeje ? M.plomien : M.szklo} strokeWidth={2} />
          <path d={`M-7,${-2 * kr - 26} Q0,${-2 * kr - 36} 7,${-2 * kr - 26} Z`} fill={M.szklo} />
        </g>
      </SvgPart>
      <SvgPart id="metal" anchor={[xl - kr - 10, yPan - kr * 0.4]}>
        <g transform={`translate(${xl} ${yPan - 10})`}>
          <ellipse cx={0} cy={-kr * 0.18} rx={kr * 0.5} ry={kr * 0.22} fill={M.metal} />
          <ellipse cx={0} cy={-kr * 0.18 - 0.5} rx={kr * 0.5 + 1.5 * e} ry={kr * 0.22 + e} fill="#d8d4c8" opacity={e} />
        </g>
      </SvgPart>
      <SvgPart id="odwazniki" anchor={[xr + 34, yPan - 40]}>
        {[0, 1, 2].map((k) => (
          <rect key={k} x={xr - 18 + k * 3} y={yPan - 14 - k * 13} width={36 - k * 6} height={12} rx={2} fill="#c9a96a" stroke="#8d7444" strokeWidth={1} />
        ))}
      </SvgPart>

      <SvgPart id="tabela" anchor={[kol[2]! + 60, TY - 22]}>
        {wiersz(TY, "", "przed", "po", C.muted, 600)}
        {wiersz(TY + 30, "metal", `${fmt(METAL0, 2)} g`, po(masaMetalu))}
        {wiersz(TY + 58, "powietrze", `${fmt(POW0, 2)} g`, po(masaPow))}
        <line x1={TX} y1={TY + 70} x2={kol[2]! + 70} y2={TY + 70} stroke={C.line} strokeWidth={1.4} />
        {wiersz(TY + 94, "razem", `${fmt(METAL0 + POW0, 2)} g`, t > 0 ? `${fmt(METAL0 + POW0, 2)} g` : "?", C.accent, 700)}
      </SvgPart>
      {flogiston && (
        <Tekst
          x={TX}
          y={TY + 122}
          lines={podziel("Teoria flogistonu: metal powinien stać się lżejszy. Pomiar: metal jest cięższy – połączył się z tlenem z powietrza.", waski ? Math.floor((W - 28) / 8.2) : Math.floor((W - TX - 14) / 8.2))}
          size={16}
          color={C.plus}
          lh={1.2}
        />
      )}
      <text x={waski ? 180 : 200} y={H - 30} fontSize={15} fontFamily={FONT} fill={C.muted} pointerEvents="none">
        {t > 0 && !play.faza.startsWith("run") ? "Belka wagi stoi poziomo." : "naczynie zamknięte szczelnie"}
      </text>
      <Guzik x={14} y={H - 58} w={150} h={48} fs={19} label={btn} onClick={() => play.toggle()} />
    </g>
  );
}

/* ═════════════════════════ widok: obserwacja czy wniosek ═════════════════════════ */

type Rubryka = "o" | "w";
const ZESTAWY: Record<string, { t: string; r: Rubryka }[]> = {
  "sol-kreda": [
    { t: "W probówce z solą kryształki zniknęły, a ciecz jest klarowna.", r: "o" },
    { t: "Sól kuchenna rozpuszcza się w wodzie.", r: "w" },
    { t: "W probówce z kredą ciecz zmętniała i stała się biała.", r: "o" },
    { t: "Kreda praktycznie nie rozpuszcza się w wodzie.", r: "w" },
    { t: "Po chwili na dnie probówki z kredą osiadł biały proszek.", r: "o" },
    { t: "Różne substancje mają różną rozpuszczalność w wodzie.", r: "w" },
  ],
  "piasek-sol": [
    { t: "Na bibule został wilgotny, żółtawoszary piasek.", r: "o" },
    { t: "Piasek nie rozpuszcza się w wodzie, dlatego został na sączku.", r: "w" },
    { t: "Do kolby spłynęła klarowna, bezbarwna ciecz.", r: "o" },
    { t: "Sól przeszła przez sączek, bo była rozpuszczona w wodzie.", r: "w" },
    { t: "W parownicy został biały, krystaliczny osad.", r: "o" },
    { t: "Mieszaninę soli i piasku można rozdzielić sączeniem i odparowaniem.", r: "w" },
  ],
  powtorka: [
    { t: "W ciepłej wodzie tabletka zniknęła szybciej niż w zimnej.", r: "o" },
    { t: "Temperatura wody wpływa na szybkość rozpuszczania tabletki.", r: "w" },
    { t: "Termometr w zlewce pokazał 35 °C.", r: "o" },
    { t: "Na sączku został szary osad, a przesącz jest klarowny.", r: "o" },
    { t: "Ten osad nie rozpuszcza się w wodzie.", r: "w" },
    { t: "Wyniki potwierdziły hipotezę.", r: "w" },
  ],
};

function Sortuj({ W }: { W: number }) {
  const zestawV = String(useSceneValue("zestaw", "sol-kreda"));
  const zdania = ZESTAWY[zestawV] ?? ZESTAWY["sol-kreda"]!;
  const podpowiedz = !!useSceneValue("podpowiedz", false);
  const klucz = zestawV;
  const [st, setSt] = useState<{ k: string; ok: number[]; zle: Rubryka | null; ost: Rubryka | null }>({ k: klucz, ok: [], zle: null, ost: null });
  const s = st.k === klucz ? st : { k: klucz, ok: [], zle: null, ost: null };
  const biezace = zdania.findIndex((_, i) => !s.ok.includes(i));
  const koniec = biezace < 0;
  const waski = W < 600;

  const wrzuc = (r: Rubryka) => {
    if (koniec) return;
    const z = zdania[biezace]!;
    if (z.r === r) setSt({ k: klucz, ok: [...s.ok, biezace], zle: null, ost: r });
    else setSt({ k: klucz, ok: s.ok, zle: r, ost: null });
  };
  const odNowa = () => setSt({ k: klucz, ok: [], zle: null, ost: null });

  const maxCh = Math.floor((W - 52) / (17.5 * 0.5));
  const linie = koniec ? podziel("Wszystkie zdania są na swoich miejscach!", maxCh) : podziel(`„${zdania[biezace]!.t}”`, maxCh);
  const kartaH = 40 + linie.length * 21.5 + 10;
  const yPod = 10 + kartaH + 24;
  const binTop = podpowiedz ? yPod + 40 : 10 + kartaH + 14;
  const binBot = H - 62;
  const colW = (W - 30) / 2;
  const maxCh2 = Math.floor((colW - 34) / (15.5 * 0.57));

  const kolumna = (r: Rubryka, x: number) => {
    const nazwa = r === "o" ? "Obserwacje" : "Wnioski";
    const kolor = r === "o" ? C.cold : C.violet;
    const zle = s.zle === r;
    let yy = binTop + 52;
    const wpisy = s.ok
      .filter((i) => zdania[i]!.r === r)
      .map((i) => {
        const l = podziel(zdania[i]!.t, maxCh2);
        const el = (
          <g key={i}>
            <circle cx={x + 16} cy={yy - 5} r={3} fill={kolor} />
            <Tekst x={x + 26} y={yy} lines={l} size={15.5} lh={1.16} />
          </g>
        );
        yy += l.length * 18 + 8;
        return el;
      });
    return (
      <g>
        <Przycisk x={x} y={binTop} w={colW} h={binBot - binTop} label={`Zapisz w rubryce: ${nazwa}`} onClick={() => wrzuc(r)}>
          <rect x={x} y={binTop} width={colW} height={binBot - binTop} rx={16} fill={C.panel} stroke={zle ? C.plus : C.line} strokeWidth={zle ? 2.4 : 1.2} strokeDasharray={koniec ? undefined : "6 5"} />
          {wpisy}
        </Przycisk>
        <SvgPart id={r === "o" ? "obserwacje" : "wnioski"} anchor={[x + colW - 24, binTop + 22]}>
          <rect x={x + 6} y={binTop + 6} width={colW - 60} height={34} fill="transparent" />
          <text x={x + 14} y={binTop + 31} fontSize={18.5} fontWeight={700} fontFamily={FONT} fill={kolor}>
            {nazwa}
          </text>
        </SvgPart>
      </g>
    );
  };

  const fb = s.zle
    ? s.zle === "w"
      ? { t: "✗ To da się zobaczyć albo zmierzyć – to obserwacja.", c: C.plus }
      : { t: "✗ Tego nie widać wprost – to wyjaśnienie, czyli wniosek.", c: C.plus }
    : s.ost
      ? { t: s.ost === "o" ? "✓ Tak – to widać albo zmierzono." : "✓ Tak – to wyjaśnienie, czyli wniosek.", c: C.accent }
      : { t: "Stuknij rubrykę, do której pasuje zdanie.", c: C.muted };

  return (
    <g>
      <SvgPart id="zdanie" anchor={[W - 26, 24]}>
        <rect x={10} y={10} width={W - 20} height={kartaH} rx={16} fill="rgba(200,242,87,0.06)" stroke={koniec ? C.line : C.accent} strokeWidth={1.8} />
        <text x={24} y={36} fontSize={15.5} fontFamily={FONT} fill={C.muted}>
          {koniec ? "Gotowe" : `Zdanie ${s.ok.length + 1} z ${zdania.length} – gdzie je zapisać?`}
        </text>
        <Tekst x={24} y={62} lines={linie} size={17.5} weight={600} color={koniec ? C.accent : C.text} lh={1.23} />
      </SvgPart>
      {podpowiedz && (
        <g pointerEvents="none">
          <Tekst x={14} y={yPod} lines={[waski ? "Widać, słychać, czuć, zmierzono? → obserwacja" : "Czy to widać, słychać, czuć albo pokazał przyrząd? → obserwacja"]} size={15} color={C.cold} />
          <Tekst x={14} y={yPod + 20} lines={[waski ? "Wyjaśnienie, przyczyna, reguła? → wniosek" : "Czy to wyjaśnienie, przyczyna albo ogólna reguła? → wniosek"]} size={15} color={C.violet} />
        </g>
      )}
      {kolumna("o", 10)}
      {kolumna("w", 20 + colW)}
      {koniec ? (
        <>
          <Guzik x={14} y={H - 54} w={150} h={46} fs={19} label="Od nowa" onClick={odNowa} />
          <Tekst x={180} y={H - 35} lines={podziel("Obserwacja – co widać. Wniosek – co z tego wynika.", Math.floor((W - 190) / 7.8))} size={15} color={C.muted} lh={1.15} />
        </>
      ) : (
        <Tekst x={14} y={H - 34} lines={podziel(fb.t, maxCh + 4).slice(0, 2)} size={16} color={fb.c} lh={1.15} />
      )}
    </g>
  );
}

/* ═════════════════════════ scena ═════════════════════════ */

const CZESCI_WIDOKU: Record<string, "plan" | "rozdzielanie" | "sortuj" | "lavoisier"> = {
  "waga-szalkowa": "lavoisier",
  naczynie: "lavoisier",
  metal: "lavoisier",
  odwazniki: "lavoisier",
  tabela: "lavoisier",
  "proba-1": "plan",
  "proba-2": "plan",
  "proba-3": "plan",
  stoper: "plan",
  stale: "plan",
  karta: "plan",
  zdanie: "sortuj",
  obserwacje: "sortuj",
  wnioski: "sortuj",
  lupa: "rozdzielanie",
  ...Object.fromEntries(Object.keys(ETAP_CZESCI).map((k) => [k, "rozdzielanie" as const])),
};

export default function PlanDoswiadczenia() {
  const scene = useScene();
  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const W = viewWidth(size, H, 420, 800, 660);
  const w = String(useSceneValue("widok", "plan"));
  const widokV = w === "rozdzielanie" || w === "sortuj" || w === "lavoisier" ? w : "plan";
  const active = scene.active;
  const widokCzesci = active ? CZESCI_WIDOKU[active] : undefined;
  // „Odkrywaj”: element z innego widoku – przestaw widok (tylko przy zmianie wyboru); uczeń sam zmienił widok – zdejmij wybór
  useEffect(() => {
    if (widokCzesci && widokCzesci !== widokV) scene.setValue("widok", widokCzesci);
  }, [active]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => {
    if (widokCzesci && widokCzesci !== widokV) scene.setActive(null);
  }, [widokV]); // eslint-disable-line react-hooks/exhaustive-deps
  const widok = widokCzesci ?? widokV;
  const motion = scene.motion > 0;
  return (
    <SvgStage
      ref={svgRef}
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label={
        widok === "plan"
          ? "Trzy zlewki z solą i stopery; karta eksperymentu: problem, hipoteza, próby, obserwacje, wniosek"
          : widok === "rozdzielanie"
            ? "Rozdzielanie mieszaniny soli i piasku: ważenie, rozpuszczanie, sączenie, odparowanie"
            : widok === "lavoisier"
              ? "Waga szalkowa z zamkniętym naczyniem z metalem; tabela mas przed prażeniem i po nim"
              : "Zdania z doświadczenia do przełożenia do rubryk: obserwacje i wnioski"
      }
    >
      {widok === "plan" ? (
        <Plan W={W} motion={motion} />
      ) : widok === "rozdzielanie" ? (
        <Rozdzielanie W={W} motion={motion} />
      ) : widok === "lavoisier" ? (
        <Lavoisier W={W} motion={motion} />
      ) : (
        <Sortuj W={W} />
      )}
    </SvgStage>
  );
}
