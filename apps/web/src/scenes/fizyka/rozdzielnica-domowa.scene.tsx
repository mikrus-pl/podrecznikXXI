/**
 * Domowa rozdzielnica 230 V (SVG): trzy żyły L, N, PE, urządzenia połączone równolegle, wyłącznik nadprądowy B16
 * i wyłącznik różnicowoprądowy (RCD 30 mA). To MODEL na ekranie – temat bezpieczeństwa; scena niczego nie każe
 * sprawdzać w prawdziwej instalacji (napisz to też w `caption`).
 *
 * Dwa widoki (jedna rzecz naraz):
 *   widok "obciazenie" – cztery urządzenia na jednym obwodzie gniazdek. Każde bierze I = P / U (U = 230 V), prądy
 *     sumują się w przewodach L i N (im bliżej rozdzielnicy, tym większy prąd). Powyżej 16 A wyzwalacz termiczny
 *     B16 „nagrzewa się” (model I²t: θ dąży do (I/16)², wyłączenie przy θ = 1; czas w scenie to sekundy, naprawdę
 *     minuty) i rozłącza obwód. Po wyłączeniu trzeba kliknąć „Załącz ponownie”.
 *   widok "przebicie"  – pralka z metalową obudową. Przebicie łączy przewód L z obudową:
 *       bez PE: obudowa ma 230 V, prądy L i N są równe, nic się nie wyłącza; dotknięcie obudowy zamyka obwód przez
 *               ciało: I = 230 V / 2875 Ω = 80 mA. B16 tego nie zauważa. RCD (jeśli jest) widzi I_L − I_N = 80 mA
 *               > 30 mA i odcina zasilanie (w scenie po ok. 1 s, naprawdę < 0,04 s),
 *       z PE:   prąd zwarcia 230 V / 1,15 Ω = 200 A płynie przewodem PE do ziemi; I_L ≠ I_N, więc wyłącza RCD,
 *               a przy 200 A > 5·16 A także człon elektromagnetyczny B16 – zanim ktokolwiek dotknie obudowy.
 * Prąd jest przemienny: jasne kreski w przewodach drgają tam i z powrotem (w zwolnieniu), tym mocniej, im większy
 * prąd; przez kilka sekund po zmianie, potem scena staje.
 *
 * Elementy (id → YAML `parts`): "rcd", "nadpradowy", "przewod-l", "przewod-n", "przewod-pe", "urzadzenia",
 * "pralka", "przebicie", "osoba", "uziemienie", "komunikat".
 *
 * Stan (`params` / `state` / `controls`):
 *   widok        "obciazenie" | "przebicie"                                    (domyślnie "obciazenie")
 *   czajnik, toster, mikrofalowka, pralka   – urządzenie włączone (kliknięcie wiersza w scenie woła `setValue`,
 *                więc w osadzeniu z widokiem „obciazenie” te cztery klucze MUSZĄ być przełącznikami w `controls`)
 *   przebicie    przewód L dotyka obudowy pralki                                (false)
 *   pe           instalacja ma przewód ochronny PE                              (true)
 *   rcd          instalacja ma wyłącznik różnicowoprądowy                       (true)
 *   dotyk        ktoś dotyka obudowy pralki                                     (false)
 * Wyłączenie zabezpieczeń jest lokalne: wraca do stanu „załączone” przy zmianie kroku albo widoku.
 */
import { useEffect, useRef, useState, type ReactNode } from "react";
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { F, FONT, clamp, liczba, useElementSize, viewWidth } from "./svg-wspolne";
import { Ind, KOL, Przycisk, STYL_PRZYCISKOW, usePetla, useWidoczny } from "./laboratorium-obwodow-wspolne";

const H = 440;
const FS = 15.5;

/* ───────────────────────── model ───────────────────────── */

const U_SIECI = 230; // V
const I_ZNAM = 16; // prąd znamionowy wyłącznika nadprądowego B16 [A]
const I_MAGN = 5 * I_ZNAM; // powyżej tego prądu B16 wyłącza natychmiast (człon elektromagnetyczny) [A]
const DI_RCD = 0.03; // prąd różnicowy, przy którym wyłącza RCD [A]
const R_PETLI = 1.15; // opór pętli zwarcia L – obudowa – PE [Ω] → 200 A
const R_CIALA = 2875; // opór ciała człowieka w tym modelu [Ω] → 80 mA
const TAU = 2.6; // stała czasowa „nagrzewania” wyzwalacza termicznego w scenie [s]
const T_POKAZ = 1300; // tyle trwa w scenie zwolniony pokaz zadziałania RCD / członu elektromagnetycznego [ms]
const T_RUCHU = 9; // tyle sekund po zmianie drgają ładunki w przewodach

const URZADZENIA = [
  { id: "czajnik", nazwa: "czajnik", P: 2300 },
  { id: "toster", nazwa: "toster", P: 1150 },
  { id: "mikrofalowka", nazwa: "mikrofalówka", P: 920 },
  { id: "pralka", nazwa: "pralka", P: 2100 },
] as const;

const C_L = "#d59b68"; // żyła fazowa: brązowa
const C_N = "#4aa8ff"; // żyła neutralna: niebieska
const C_PE = "#d8d04c"; // żyła ochronna: żółto-zielona
const C_PE2 = "#3fae5a";

interface Powod {
  rodzaj: "przeciazenie" | "zwarcie" | "rcd" | "oba";
  IL: number;
  IN: number;
  droga: "pe" | "cialo" | "brak";
}
interface Wyl {
  klucz: string;
  b16: boolean;
  rcd: boolean;
  powod: Powod | null;
}

const ampery = (i: number) => `${liczba(i, 2)} A`;
const roznica = (d: number) => (Math.abs(d) < 0.9995 ? `${liczba(d * 1000, 0)} mA` : ampery(d));
/** Amplituda drgań kresek w przewodzie – rośnie z prądem (pierwiastkowo, żeby 80 mA i 200 A dało się narysować). */
const amplituda = (I: number) => (I <= 1e-6 ? 0 : clamp(2.6 * Math.sqrt(I), 1.5, 12));

/* ───────────────────────── drobne rysunki ───────────────────────── */

/** Przewód z drgającymi ładunkami (prąd przemienny). `amp` = 0 → sam przewód. */
function Zyla({ d, kolor, I, paski, gruby = 3.4 }: { d: string; kolor: string; I: number; paski?: string; gruby?: number }) {
  const a = amplituda(I);
  return (
    <g fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path d={d} stroke={kolor} strokeWidth={gruby} />
      {paski && <path d={d} stroke={paski} strokeWidth={gruby} strokeDasharray="6 7" strokeLinecap="butt" />}
      {a > 0 && <path d={d} stroke="#ffffff" strokeOpacity={0.9} strokeWidth={2.2} strokeDasharray="0.1 9" data-amp={a.toFixed(2)} />}
    </g>
  );
}

function Dzwignia({ x, y, on }: { x: number; y: number; on: boolean }) {
  return (
    <g pointerEvents="none">
      <rect x={x} y={y} width={18} height={32} rx={6} fill={KOL.tlo} stroke={on ? F.mint : KOL.awaria} strokeWidth={1.6} />
      <rect className="rd-dzwignia" x={x + 3} y={y + 3} width={12} height={13} rx={4} fill={on ? F.mint : KOL.awaria} style={{ transform: `translateY(${on ? 0 : 13}px)` }} />
    </g>
  );
}

function Uziemienie({ x, y, kolor }: { x: number; y: number; kolor: string }) {
  return (
    <g stroke={kolor} strokeWidth={2.4} strokeLinecap="round">
      <line x1={x - 12} x2={x + 12} y1={y} y2={y} />
      <line x1={x - 8} x2={x + 8} y1={y + 6} y2={y + 6} />
      <line x1={x - 4} x2={x + 4} y1={y + 12} y2={y + 12} />
    </g>
  );
}

/* ───────────────────────── scena ───────────────────────── */

export default function RozdzielnicaDomowa() {
  const scene = useScene();
  const widok = String(useSceneValue("widok", "obciazenie")) === "przebicie" ? "przebicie" : "obciazenie";
  const awaria = widok === "przebicie";
  const wCz = !!useSceneValue("czajnik", false);
  const wTo = !!useSceneValue("toster", false);
  const wMi = !!useSceneValue("mikrofalowka", false);
  const wPr = !!useSceneValue("pralka", awaria);
  const przebicie = !!useSceneValue("przebicie", false) && awaria;
  const pe = !!useSceneValue("pe", true);
  const rcd = !!useSceneValue("rcd", true);
  const dotyk = !!useSceneValue("dotyk", false) && awaria;
  const wl: Record<string, boolean> = { czajnik: wCz, toster: wTo, mikrofalowka: wMi, pralka: wPr };
  const lista = awaria ? URZADZENIA.filter((u) => u.id === "pralka") : [...URZADZENIA];

  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const widoczny = useWidoczny(svgRef);
  const W = viewWidth(size, H, 380, 720, 500);
  const ruchomo = scene.motion > 0;

  /* ── zabezpieczenia: stan lokalny, ważny dla bieżącego kroku i widoku ── */
  const kluczStanu = `${scene.step}|${widok}`;
  const [wylS, setWyl] = useState<Wyl>({ klucz: kluczStanu, b16: false, rcd: false, powod: null });
  const wyl: Wyl = wylS.klucz === kluczStanu ? wylS : { klucz: kluczStanu, b16: false, rcd: false, powod: null };
  const zas = !wyl.b16 && !wyl.rcd; // zasilanie załączone

  /* ── prądy (prawo Ohma, I prawo Kirchhoffa) ── */
  const prad = (id: string, P: number) => (zas && wl[id] ? P / U_SIECI : 0);
  const Iurz = lista.reduce((s, u) => s + prad(u.id, u.P), 0);
  const IPE = zas && przebicie && pe ? U_SIECI / R_PETLI : 0; // zwarcie przez obudowę i przewód ochronny
  const Icialo = zas && przebicie && !pe && dotyk ? U_SIECI / R_CIALA : 0; // obwód zamknięty przez ciało
  const IL = Iurz + IPE + Icialo;
  const IN = Iurz;
  const dI = IL - IN;
  const obudowa230 = zas && przebicie && !pe;
  const moc = lista.reduce((s, u) => s + (wl[u.id] ? u.P : 0), 0);

  const wyzwRCD = rcd && zas && dI > DI_RCD;
  const wyzwMagn = zas && IL > I_MAGN;
  const przeciazenie = zas && IL > I_ZNAM && !wyzwMagn;

  useEffect(() => {
    if (!wyzwRCD && !wyzwMagn) return;
    const powod: Powod = { rodzaj: wyzwRCD && wyzwMagn ? "oba" : wyzwRCD ? "rcd" : "zwarcie", IL, IN, droga: IPE > 0 ? "pe" : Icialo > 0 ? "cialo" : "brak" };
    const wylacz = () => setWyl({ klucz: kluczStanu, b16: wyzwMagn, rcd: wyzwRCD, powod });
    if (!ruchomo) {
      wylacz();
      return;
    }
    const id = window.setTimeout(wylacz, T_POKAZ);
    return () => window.clearTimeout(id);
  }, [wyzwRCD, wyzwMagn, kluczStanu, ruchomo, IL, IN]); // eslint-disable-line react-hooks/exhaustive-deps

  /* ── wyzwalacz termiczny B16 i drgania ładunków ── */
  const thetaRef = useRef(0);
  const [theta, setTheta] = useState(0);
  const [biegnie, setBiegnie] = useState(false);
  const czas = useRef(0);
  const faza = useRef(0);
  useEffect(() => {
    thetaRef.current = 0;
    setTheta(0);
  }, [kluczStanu]);
  const zmiana = `${kluczStanu}|${wCz}|${wTo}|${wMi}|${wPr}|${przebicie}|${pe}|${rcd}|${dotyk}|${wyl.b16}|${wyl.rcd}`;
  useEffect(() => {
    czas.current = 0;
    setBiegnie(true);
  }, [zmiana]);
  // bez animacji (ograniczenie ruchu): od razu stan końcowy
  useEffect(() => {
    if (ruchomo) return;
    const cel = zas ? (IL / I_ZNAM) ** 2 : 0;
    if (przeciazenie) setWyl({ klucz: kluczStanu, b16: true, rcd: false, powod: { rodzaj: "przeciazenie", IL, IN, droga: "brak" } });
    thetaRef.current = Math.min(1, cel);
    setTheta(Math.min(1, cel));
  }, [ruchomo, zas, IL, przeciazenie, kluczStanu]); // eslint-disable-line react-hooks/exhaustive-deps

  const svgEl = svgRef.current;
  usePetla(ruchomo && biegnie && widoczny, (dt) => {
    czas.current += dt;
    // drgania: sinus o okresie ok. 0,9 s (w gniazdku 0,02 s), wygasają pod koniec okna ruchu
    faza.current += dt * 7;
    const obw = clamp(T_RUCHU - czas.current, 0, 1);
    const s = Math.sin(faza.current) * obw;
    svgEl?.querySelectorAll<SVGPathElement>("[data-amp]").forEach((el) => {
      el.setAttribute("stroke-dashoffset", (Number(el.dataset.amp) * s).toFixed(2));
    });
    // nagrzewanie: θ dąży do (I / 16 A)²; przy θ = 1 wyłącznik rozłącza
    const cel = zas && !wyzwMagn ? (IL / I_ZNAM) ** 2 : 0;
    const t = thetaRef.current + (cel - thetaRef.current) * (1 - Math.exp(-dt / TAU));
    thetaRef.current = t;
    if (zas && !wyzwMagn && t >= 1) {
      thetaRef.current = 1;
      setTheta(1);
      setWyl({ klucz: kluczStanu, b16: true, rcd: false, powod: { rodzaj: "przeciazenie", IL, IN, droga: "brak" } });
      return;
    }
    setTheta((old) => (Math.abs(old - t) > 0.012 ? t : old));
    if (czas.current > T_RUCHU && Math.abs(cel - t) < 0.01) {
      setTheta(t);
      setBiegnie(false);
    }
  });

  const zalacz = () => setWyl({ klucz: kluczStanu, b16: false, rcd: false, powod: null });

  /* ── układ ── */
  const mW = (W - 28) / 2;
  const xR = 10; // moduł RCD
  const xB = 10 + mW + 8; // moduł B16
  const yM = 8;
  const hM = 90;
  const xL = 22;
  const xN = 46;
  const xPE = 72;
  const yBus = yM + hM; // przewody wychodzą z rozdzielnicy
  const rx0 = 98;
  const rx1 = W - 10;
  const wierszH = 46;
  const wierszY = (i: number) => 128 + i * 52;

  // pralka i osoba (widok „przebicie”)
  const cw = Math.min(190, (W - 108) * 0.58);
  const cx0 = rx0;
  const cx1 = rx0 + cw;
  const cy0 = 128;
  const cy1 = 292;
  const yStL = 156;
  const yStN = 240;
  const yStPE = 274;
  const ox = cx1 + clamp((rx1 - cx1) / 2 + 6, 58, 78); // oś sylwetki
  const reka: [number, number] = dotyk ? [cx1 + 2, 204] : [ox - 15, 236];

  /* ── komunikaty (krótkie – muszą się mieścić na telefonie) ── */
  const p = wyl.powod;
  let linie: { t: ReactNode; k: string }[];
  if (!zas && p) {
    if (p.rodzaj === "przeciazenie")
      linie = [
        { t: "Wyłącznik nadprądowy rozłączył obwód.", k: KOL.awaria },
        { t: `Płynęło ${ampery(p.IL)} – więcej niż ${I_ZNAM} A.`, k: F.muted },
      ];
    else if (p.rodzaj === "zwarcie")
      linie = [
        { t: `Zwarcie przez PE (${ampery(p.IL - p.IN)}) – B16 wyłączył.`, k: KOL.awaria },
        { t: "Obudowa nie została pod napięciem.", k: F.muted },
      ];
    else if (p.droga === "cialo")
      linie = [
        { t: `RCD wykrył różnicę ${roznica(p.IL - p.IN)} – odcięte.`, k: KOL.awaria },
        { t: "Naprawdę trwa to krócej niż 0,04 s.", k: F.muted },
      ];
    else
      linie = [
        { t: "Zasilanie odcięte w mniej niż 0,04 s.", k: KOL.awaria },
        { t: "Prąd wybrał przewód PE, nie człowieka.", k: F.muted },
      ];
  } else if (awaria) {
    if (IPE > 0)
      linie = [
        { t: `Prąd ${ampery(IPE)} ucieka przewodem PE do ziemi.`, k: KOL.awaria },
        { t: "Pokaz zwolniony – zabezpieczenia działają…", k: F.muted },
      ];
    else if (Icialo > 0)
      linie = rcd
        ? [
            { t: `Przez ciało płynie ${roznica(Icialo)} – RCD to widzi…`, k: KOL.awaria },
            { t: "Pokaz zwolniony: naprawdę mniej niż 0,04 s.", k: F.muted },
          ]
        : [
            { t: `Przez ciało płynie ${roznica(Icialo)} – grozi śmiercią!`, k: KOL.awaria },
            { t: `B16 „widzi” tylko ${ampery(IL)} i nie reaguje.`, k: F.muted },
          ];
    else if (obudowa230)
      linie = [
        { t: "Obudowa pralki jest pod napięciem 230 V!", k: KOL.awaria },
        { t: "Pralka działa dalej – nic tego nie zdradza.", k: F.muted },
      ];
    else
      linie = [
        { t: "Sprawna pralka: prąd płynie tylko w L i N.", k: F.text },
        { t: pe ? "Przewód PE czeka bez prądu." : "W tej instalacji nie ma przewodu PE.", k: F.muted },
      ];
  } else if (przeciazenie)
    linie = [
      { t: `Przeciążenie: ${ampery(IL)} > ${I_ZNAM} A`, k: KOL.awaria },
      { t: "Wyzwalacz termiczny się nagrzewa…", k: F.muted },
    ];
  else if (IL > 0)
    linie = [
      { t: `razem: ${liczba(moc, 0)} W : ${U_SIECI} V = ${ampery(IL)}`, k: F.text },
      { t: `zapas do granicy ${I_ZNAM} A: ${ampery(I_ZNAM - IL)}`, k: F.muted },
    ];
  else
    linie = [
      { t: "Kliknij urządzenie, żeby je włączyć.", k: F.text },
      { t: `Każde dostaje pełne ${U_SIECI} V.`, k: F.muted },
    ];
  const yKom = awaria ? 336 : 128 + lista.length * 52 + 16;

  /* ── odczyty RCD: na żywo albo zapamiętane z chwili wyłączenia ── */
  const rIL = wyl.rcd && p ? p.IL : IL;
  const rIN = wyl.rcd && p ? p.IN : IN;
  const rdI = rIL - rIN;
  const alarmRCD = rdI > DI_RCD;
  const pokazI = zas ? IL : 0;
  const skala = 24; // koniec skali wskaźnika prądu [A]
  const pasekW = mW - 24;

  // prąd w pionowych przewodach L i N: przy rozdzielnicy płynie suma, niżej coraz mniej
  const odcinki = lista.map((u, i) => ({ u, i, I: prad(u.id, u.P) }));
  const sumaOd = (i: number) => odcinki.slice(i).reduce((s, o) => s + o.I, 0);
  const yKrok = (i: number) => (awaria ? 0 : wierszY(i));

  const opis =
    `Domowa rozdzielnica 230 V. Prąd w przewodzie fazowym ${ampery(pokazI)}, granica ${I_ZNAM} A. ` +
    (zas ? "Zasilanie załączone." : "Zasilanie wyłączone przez zabezpieczenie.") +
    (awaria ? ` Przebicie na obudowę: ${przebicie ? "tak" : "nie"}; przewód PE: ${pe ? "jest" : "brak"}; RCD: ${rcd ? "jest" : "brak"}.` : "");

  return (
    <SvgStage ref={svgRef} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={opis}>
      <style>{`${STYL_PRZYCISKOW}
        .rd-dzwignia { transition: transform .18s ease-out; }
        @media (prefers-reduced-motion: reduce) { .rd-dzwignia { transition: none; } }
      `}</style>

      {/* ── przewody z rozdzielnicy ── */}
      <SvgPart id="przewod-l" anchor={[xL, awaria ? 200 : 150]}>
        {awaria ? (
          <Zyla d={`M${xL} ${yBus} L${xL} ${yStL} L${cx0 + 30} ${yStL}`} kolor={C_L} I={IL} />
        ) : (
          odcinki.map((o) => (
            <g key={o.u.id}>
              <Zyla d={`M${xL} ${o.i === 0 ? yBus : yKrok(o.i - 1) + 12} L${xL} ${yKrok(o.i) + 12}`} kolor={C_L} I={sumaOd(o.i)} />
              <Zyla d={`M${xL} ${yKrok(o.i) + 12} L${rx0} ${yKrok(o.i) + 12}`} kolor={C_L} I={o.I} gruby={2.6} />
              <circle cx={xL} cy={yKrok(o.i) + 12} r={3.6} fill={C_L} />
            </g>
          ))
        )}
        <path d={`M${xL} ${yBus} L${xL} ${awaria ? yStL : yKrok(lista.length - 1) + 12}`} stroke="transparent" strokeWidth={16} fill="none" />
      </SvgPart>
      <SvgPart id="przewod-n" anchor={[xN, awaria ? 200 : 202]}>
        {awaria ? (
          <Zyla d={`M${xN} ${yBus} L${xN} ${yStN} L${cx0 + 30} ${yStN}`} kolor={C_N} I={IN} />
        ) : (
          odcinki.map((o) => (
            <g key={o.u.id}>
              <Zyla d={`M${xN} ${o.i === 0 ? yBus : yKrok(o.i - 1) + 23} L${xN} ${yKrok(o.i) + 23}`} kolor={C_N} I={sumaOd(o.i)} />
              <Zyla d={`M${xN} ${yKrok(o.i) + 23} L${rx0} ${yKrok(o.i) + 23}`} kolor={C_N} I={o.I} gruby={2.6} />
              <circle cx={xN} cy={yKrok(o.i) + 23} r={3.6} fill={C_N} />
            </g>
          ))
        )}
        <path d={`M${xN} ${yBus} L${xN} ${awaria ? yStN : yKrok(lista.length - 1) + 23}`} stroke="transparent" strokeWidth={16} fill="none" />
      </SvgPart>
      <SvgPart id="przewod-pe" anchor={[xPE, awaria ? 222 : 254]}>
        {pe || !awaria ? (
          awaria ? (
            <>
              <Zyla d={`M${xPE} ${yBus} L${xPE} 300`} kolor={C_PE} paski={C_PE2} I={0} />
              <Zyla d={`M${cx0} ${yStPE} L${xPE} ${yStPE} L${xPE} 300`} kolor={C_PE} paski={C_PE2} I={IPE} />
              <circle cx={xPE} cy={yStPE} r={3.6} fill={C_PE} />
              <circle cx={cx0} cy={yStPE} r={5} fill={C_PE} stroke={KOL.tlo} strokeWidth={1.5} />
            </>
          ) : (
            odcinki.map((o) => (
              <g key={o.u.id}>
                <Zyla d={`M${xPE} ${o.i === 0 ? yBus : yKrok(o.i - 1) + 34} L${xPE} ${yKrok(o.i) + 34}`} kolor={C_PE} paski={C_PE2} I={0} />
                <Zyla d={`M${xPE} ${yKrok(o.i) + 34} L${rx0} ${yKrok(o.i) + 34}`} kolor={C_PE} paski={C_PE2} I={0} gruby={2.6} />
                <circle cx={xPE} cy={yKrok(o.i) + 34} r={3.6} fill={C_PE} />
              </g>
            ))
          )
        ) : (
          <path d={`M${xPE} ${yBus} L${xPE} 300`} stroke={F.dim} strokeWidth={2} strokeDasharray="3 7" fill="none" />
        )}
        <path d={`M${xPE} ${yBus} L${xPE} ${awaria ? 300 : yKrok(lista.length - 1) + 34}`} stroke="transparent" strokeWidth={16} fill="none" />
      </SvgPart>
      {/* podpisy żył */}
      <g fontFamily={FONT} fontSize={FS} fontWeight={800} pointerEvents="none">
        {(
          [
            [xL, "L", C_L, 22],
            [xN, "N", C_N, 22],
            [xPE, "PE", pe || !awaria ? C_PE : F.dim, 30],
          ] as const
        ).map(([x, t, c, w]) => (
          <g key={t}>
            <rect x={x - w / 2} y={102} width={w} height={20} rx={7} fill={KOL.tlo} stroke={c} strokeWidth={1.3} />
            <text x={x} y={112} dy="0.36em" textAnchor="middle" fill={c}>
              {t}
            </text>
          </g>
        ))}
      </g>

      {/* ── rozdzielnica: RCD ── */}
      <SvgPart id="rcd" anchor={[xR + mW - 20, yM + 60]}>
        <rect x={xR} y={yM} width={mW} height={hM} rx={11} fill={F.panel} stroke={rcd ? (alarmRCD ? KOL.awaria : F.line) : F.dim} strokeWidth={alarmRCD && rcd ? 2 : 1.2} strokeDasharray={rcd ? undefined : "5 5"} />
        {rcd ? (
          <g fontFamily={FONT} fontSize={FS} pointerEvents="none">
            <text x={xR + 12} y={yM + 22} fontWeight={750} fill={F.text}>
              RCD 30 mA
            </text>
            <Dzwignia x={xR + mW - 30} y={yM + 9} on={!wyl.rcd} />
            <text x={xR + 12} y={yM + 43} fill={C_L} style={{ fontVariantNumeric: "tabular-nums" }}>
              <Ind s="I" i="L" fs={FS} />
              {`= ${ampery(rIL)}`}
            </text>
            <text x={xR + 12} y={yM + 62} fill={C_N} style={{ fontVariantNumeric: "tabular-nums" }}>
              <Ind s="I" i="N" fs={FS} />
              {`= ${ampery(rIN)}`}
            </text>
            <text x={xR + 12} y={yM + 81} fontWeight={alarmRCD ? 750 : 500} fill={alarmRCD ? KOL.awaria : F.muted}>
              {`różnica: ${roznica(rdI)}`}
            </text>
          </g>
        ) : (
          <g fontFamily={FONT} fontSize={FS} pointerEvents="none">
            <text x={xR + 12} y={yM + 36} fontWeight={700} fill={F.dim}>
              brak RCD
            </text>
            <text x={xR + 12} y={yM + 58} fill={F.dim}>
              stara instalacja
            </text>
          </g>
        )}
      </SvgPart>

      {/* ── rozdzielnica: wyłącznik nadprądowy B16 ── */}
      <SvgPart id="nadpradowy" anchor={[xB + mW - 20, yM + 60]}>
        <rect x={xB} y={yM} width={mW} height={hM} rx={11} fill={F.panel} stroke={wyl.b16 || przeciazenie ? KOL.awaria : F.line} strokeWidth={wyl.b16 || przeciazenie ? 2 : 1.2} />
        <g fontFamily={FONT} fontSize={FS} pointerEvents="none">
          <text x={xB + 12} y={yM + 22} fontWeight={750} fill={F.text}>
            nadprądowy B16
          </text>
          <Dzwignia x={xB + mW - 30} y={yM + 9} on={!wyl.b16} />
          <text x={xB + 12} y={yM + 45} fontSize={19} fontWeight={750} fill={pokazI > I_ZNAM ? KOL.awaria : zas ? KOL.energia : F.dim} style={{ fontVariantNumeric: "tabular-nums" }}>
            {`I = ${ampery(pokazI)}`}
          </text>
          {/* wskaźnik prądu ze znacznikiem 16 A */}
          <rect x={xB + 12} y={yM + 54} width={pasekW} height={8} rx={4} fill="rgba(255,255,255,0.09)" />
          <rect x={xB + 12} y={yM + 54} width={Math.max(0, (Math.min(pokazI, skala) / skala) * pasekW)} height={8} rx={4} fill={pokazI > I_ZNAM ? KOL.awaria : KOL.energia} />
          <line x1={xB + 12 + (I_ZNAM / skala) * pasekW} x2={xB + 12 + (I_ZNAM / skala) * pasekW} y1={yM + 50} y2={yM + 66} stroke={F.text} strokeWidth={2} />
          <text x={xB + 12} y={yM + 82} fontWeight={wyl.b16 ? 750 : 500} fill={wyl.b16 ? KOL.awaria : theta > 0.9 ? KOL.awaria : F.muted} style={{ fontVariantNumeric: "tabular-nums" }}>
            {wyl.b16 ? "WYŁĄCZONY" : `nagrzanie: ${liczba(Math.min(1, theta) * 100, 0)}%`}
          </text>
        </g>
      </SvgPart>

      {/* ── urządzenia na obwodzie (widok „obciążenie”) ── */}
      {!awaria && (
        <SvgPart id="urzadzenia" anchor={[rx1 - 20, wierszY(0) - 4]}>
          {lista.map((u, i) => {
            const on = wl[u.id]!;
            const y = wierszY(i);
            const I = u.P / U_SIECI;
            return (
              <Przycisk key={u.id} x={rx0} y={y} w={rx1 - rx0} h={wierszH} aria={u.nazwa[0]!.toUpperCase() + u.nazwa.slice(1)} kolor={on ? KOL.energia : F.muted} wypelnienie={on ? 0.1 : 0.05} onClick={() => scene.setValue(u.id, !on)}>
                <g fontFamily={FONT} pointerEvents="none">
                  <text x={rx0 + 14} y={y + 19} fontSize={16} fontWeight={700} fill={on ? F.text : F.muted}>
                    {u.nazwa}
                  </text>
                  <text x={rx0 + 14} y={y + 38} fontSize={FS} fill={on && zas ? KOL.energia : F.dim} style={{ fontVariantNumeric: "tabular-nums" }}>
                    {on ? `${u.P} W : ${U_SIECI} V ${Number.isInteger(I * 100) ? "=" : "≈"} ${ampery(I)}` : `${u.P} W · wyłączone`}
                  </text>
                  <rect x={rx1 - 52} y={y + 12} width={38} height={22} rx={11} fill={on ? KOL.energia : "rgba(255,255,255,0.12)"} fillOpacity={on ? 0.9 : 1} />
                  <circle cx={on ? rx1 - 25 : rx1 - 41} cy={y + 23} r={8} fill={on ? KOL.tlo : F.muted} />
                </g>
              </Przycisk>
            );
          })}
        </SvgPart>
      )}

      {/* ── pralka z metalową obudową (widok „przebicie”) ── */}
      {awaria && (
        <>
          {/* podłoga i ziemia */}
          <g pointerEvents="none">
            <line x1={cx0 - 6} x2={rx1} y1={cy1} y2={cy1} stroke={F.dim} strokeWidth={2} />
            {Array.from({ length: Math.floor((rx1 - cx0) / 16) }, (_, i) => (
              <line key={i} x1={cx0 + 4 + i * 16} x2={cx0 - 4 + i * 16} y1={cy1 + 3} y2={cy1 + 11} stroke={F.dim} strokeWidth={1.4} opacity={0.6} />
            ))}
          </g>
          <SvgPart id="uziemienie" anchor={[xPE + 26, 314]}>
            <rect x={xPE - 18} y={296} width={36} height={24} fill="transparent" />
            <Uziemienie x={xPE} y={302} kolor={pe ? C_PE : F.dim} />
          </SvgPart>

          <SvgPart id="pralka" anchor={[cx1 - 4, cy0 + 40]}>
            <rect x={cx0} y={cy0} width={cw} height={cy1 - cy0} rx={12} fill="#15142a" stroke={obudowa230 ? KOL.awaria : F.metal} strokeWidth={obudowa230 ? 4 : 3} />
            {/* bęben */}
            <circle cx={cx0 + cw * 0.62} cy={cy0 + 104} r={Math.min(40, cw * 0.24)} fill="none" stroke={F.dim} strokeWidth={2} />
            <circle cx={cx0 + cw * 0.62} cy={cy0 + 104} r={Math.min(40, cw * 0.24) - 9} fill="rgba(255,255,255,0.03)" stroke={F.dim} strokeWidth={1} />
            {/* grzałka między L i N */}
            <Zyla d={`M${cx0 + 30} ${yStL} L${cx0 + 30} ${yStL + 14} l-8 6 l16 8 l-16 8 l16 8 l-16 8 l16 8 l-8 6 L${cx0 + 30} ${yStN}`} kolor={wPr && zas ? F.hot : F.metal} I={prad("pralka", 2100)} gruby={2.6} />
            <circle cx={cx0 + 30} cy={yStL} r={3.6} fill={C_L} />
            <circle cx={cx0 + 30} cy={yStN} r={3.6} fill={C_N} />
            <text x={cx0 + cw / 2 + 8} y={cy1 - 12} textAnchor="middle" fontSize={FS} fill={F.muted} fontFamily={FONT} pointerEvents="none">
              {!wPr ? "pralka wyłączona" : zas ? `pralka · ${ampery(2100 / U_SIECI)}` : "pralka bez zasilania"}
            </text>
            <text x={cx1 - 11} y={cy0 + 22} textAnchor="end" fontSize={FS} fontWeight={obudowa230 ? 750 : 500} fill={obudowa230 ? KOL.awaria : F.muted} fontFamily={FONT} pointerEvents="none">
              {obudowa230 ? "obudowa: 230 V" : IPE > 0 ? "zwarcie do PE" : "obudowa: 0 V"}
            </text>
          </SvgPart>

          {przebicie && (
            <SvgPart id="przebicie" anchor={[cx0 + 62, yStL + 2]}>
              {/* goły przewód L dotyka obudowy */}
              <path d={`M${cx0 + 30} ${yStL} l4 -9 l-6 -6 l5 -7 L${cx0 + 28} ${cy0 + 2}`} fill="none" stroke={KOL.awaria} strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" />
              <path d={`M${cx0 + 14} ${cy0 + 13} l7 -4 M${cx0 + 42} ${cy0 + 13} l-7 -4`} stroke={KOL.awaria} strokeWidth={2} strokeLinecap="round" />
              <circle cx={cx0 + 32} cy={yStL - 14} r={18} fill="transparent" />
              {IPE > 0 && <Zyla d={`M${cx0 + 2} ${cy0 + 14} L${cx0 + 2} ${yStPE}`} kolor={KOL.awaria} I={IPE} gruby={2.4} />}
            </SvgPart>
          )}

          <SvgPart id="osoba" anchor={[ox + 30, 176]}>
            <rect x={ox - 26} y={150} width={52} height={142} fill="transparent" />
            <g fill="none" stroke={Icialo > 0 ? KOL.awaria : F.text} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" opacity={0.92}>
              <circle cx={ox} cy={168} r={13} fill="#15142a" strokeWidth={3.5} />
              <path d={`M${ox} 183 L${ox} 240`} />
              <path d={`M${ox} 240 L${ox - 11} 289 M${ox} 240 L${ox + 11} 289`} />
              <path d={`M${ox} 194 L${ox + 14} 236`} />
              <path d={`M${ox} 194 L${reka[0]} ${reka[1]}`} />
            </g>
            {Icialo > 0 && (
              <>
                <Zyla d={`M${reka[0]} ${reka[1]} L${ox} 194 L${ox} 240 L${ox + 11} 289 L${ox + 11} 304`} kolor="transparent" I={Icialo} gruby={1} />
                <path d={`M${ox + 5} 300 l6 8 l6 -8`} fill="none" stroke={KOL.awaria} strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round" />
                <text x={ox} y={145} textAnchor="middle" fontSize={16.5} fontWeight={800} fill={KOL.awaria} fontFamily={FONT} pointerEvents="none">
                  {roznica(Icialo)}
                </text>
              </>
            )}
          </SvgPart>
        </>
      )}

      {/* ── komunikat i ponowne załączenie ── */}
      <SvgPart id="komunikat" anchor={[W - 28, yKom + 10]}>
        <rect x={8} y={yKom - 16} width={W - 16} height={48} fill="transparent" />
        {linie.map((l, i) => (
          <text key={i} x={W / 2} y={yKom + i * 22} dy="0.36em" textAnchor="middle" fontSize={W < 430 ? FS : 16.5} fontWeight={i === 0 ? 650 : 500} fill={l.k} fontFamily={FONT} pointerEvents="none">
            {l.t}
          </text>
        ))}
      </SvgPart>
      {!zas && <Przycisk x={W / 2 - 110} y={yKom + 38} w={220} h={44} label="Załącz ponownie" aria="Załącz ponownie" onClick={zalacz} />}
    </SvgStage>
  );
}
