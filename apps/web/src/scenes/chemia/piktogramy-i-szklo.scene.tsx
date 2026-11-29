/**
 * Piktogramy i szkło (SVG, bez three.js) – chemia kl. VII, lekcje `szklo-i-sprzet-laboratoryjny`,
 * `bezpieczenstwo-i-piktogramy`, `powtorka-chemia-i-laboratorium`.
 *
 * Dwa widoki (`widok`):
 *  - "szklo": stół pracowni z jedną z pięciu rodzin sprzętu z lekcji (`rodzina` 1–5) – rysunek i nazwa każdego
 *    elementu; każdy element jest klikalny (opis „do czego służy” w YAML-u `parts`). Rozmiary umowne.
 *  - "piktogramy": 9 piktogramów GHS (biały romb, czerwona ramka, czarny symbol – rysunki własne, schematyczne).
 *    `tryb` "poznaj" – karty z nazwą zagrożenia i przykładem produktu z lekcji (klikalne);
 *    `tryb` "dopasuj" – scena podaje opis zagrożenia, uczeń stuka właściwy znak (karty bez podpisów, w innej
 *    kolejności niż w „poznaj”); błędny wybór mówi, co to za znak; licznik „3 z 9”, na końcu przycisk „Od nowa”.
 *    W trybie „dopasuj” karty NIE są elementami `parts` (klik nie może zdradzać nazwy w panelu).
 *
 * Elementy (id → YAML `parts`):
 *   sprzęt: "probowka", "zlewka", "kolba-stozkowa", "kolba-kulista", "szkielko-zegarkowe", "szalka-petriego",
 *     "cylinder-miarowy", "pipeta", "waga", "termometr", "lejek", "bibula", "rozdzielacz", "parownica",
 *     "krystalizator", "palnik", "trojnog", "lyzeczka-do-spalan", "statyw-na-probowki", "statyw-laboratoryjny",
 *     "lapa-do-probowek", "szczypce", "mozdzierz", "bagietka", "szpatulka", "korek";
 *   piktogramy: "ghs-wybuchowe", "ghs-latwopalne", "ghs-utleniajace", "ghs-gaz", "ghs-zrace", "ghs-toksyczne",
 *     "ghs-drazniace", "ghs-zdrowie", "ghs-srodowisko".
 * Stan (`params` / `state` / `controls`):
 *   widok     "szklo" | "piktogramy"                       (domyślnie "szklo")
 *   rodzina   1–5 – która rodzina sprzętu stoi na stole     (1)
 *   tryb      "poznaj" | "dopasuj"                          ("poznaj")
 *   wyroznij  lista id po przecinku (bez „ghs-”) – obwódka akcentu wokół kilku elementów naraz, np.
 *             "zlewka,kolba-stozkowa" albo "latwopalne,utleniajace"   ("")
 * Wybranie w trybie „Odkrywaj” elementu spoza bieżącego widoku przestawia widok (`setValue`): dlatego w osadzeniu
 * z częściami sprzętu `rodzina` MUSI być w `controls`, z piktogramami – `tryb`, a z obiema grupami – także `widok`.
 */
import { useEffect, useState } from "react";
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { Guzik } from "../biologia/kosc-laboratorium-wspolne";
import { C, FONT, clamp, useElementSize, viewWidth } from "./svg-wspolne";
import { GHS, Piktogram, RODZINY, RysSprzetu, SPRZET, podziel } from "./piktogramy-i-szklo-wspolne";

const H = 460;
const FS = 17; // ok. 13–14 px na telefonie

/** Kolejność kart w trybie „dopasuj” (inna niż w lekcji) i kolejność pytań. */
const UKLAD_DOPASUJ = ["zrace", "gaz", "latwopalne", "zdrowie", "wybuchowe", "srodowisko", "toksyczne", "utleniajace", "drazniace"];
const PYTANIA = ["latwopalne", "zrace", "srodowisko", "utleniajace", "drazniace", "toksyczne", "gaz", "zdrowie", "wybuchowe"];

function Tekst({ x, y, lines, size = FS, color = C.text, weight = 400, anchor = "middle", lh = 1.18 }: { x: number; y: number; lines: string[]; size?: number; color?: string; weight?: number; anchor?: "start" | "middle" | "end"; lh?: number }) {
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

/* ───────────────────────── widok: szkło ───────────────────────── */

function Szklo({ W, rodzina, wyroznij }: { W: number; rodzina: number; wyroznij: string[] }) {
  const waski = W < 560;
  const items = SPRZET.filter((s) => s.rodzina === rodzina);
  const n = items.length;
  const rows = n >= (waski ? 4 : 6) ? 2 : 1;
  const cols = Math.ceil(n / rows);
  const top = waski ? 72 : 58;
  const bottom = H - 10;
  const rowH = (bottom - top) / rows;
  const cellW = (W - 20) / cols;
  const LAB = 46; // miejsce na podpis (2 wiersze)
  const s = Math.min(1.7, (rowH - LAB - 22) / 104, (cellW - 12) / 96);
  const maxCh = Math.max(8, Math.floor((cellW - 6) / (FS * 0.52)));
  const blok = 104 * s + LAB;
  return (
    <g>
      {waski ? (
        <>
          <Tekst x={14} y={28} anchor="start" size={15.5} color={C.muted} lines={[`Rodzina ${rodzina} z 5`]} />
          <Tekst x={14} y={54} anchor="start" size={18} weight={700} lines={[RODZINY[rodzina] ?? ""]} />
        </>
      ) : (
        <text x={14} y={34} fontSize={19} fontFamily={FONT} fill={C.muted} pointerEvents="none">
          {`Rodzina ${rodzina} z 5: `}
          <tspan fill={C.text} fontWeight={700}>
            {RODZINY[rodzina]}
          </tspan>
        </text>
      )}
      {Array.from({ length: rows }, (_, r) => {
        const base = top + r * rowH + (rowH - blok) / 2 + 104 * s;
        return <line key={r} x1={10} y1={base + 2} x2={W - 10} y2={base + 2} stroke={C.line} strokeWidth={2} />;
      })}
      {items.map((it, i) => {
        const r = Math.floor(i / cols);
        const inRow = r === rows - 1 ? n - cols * (rows - 1) : cols;
        const c = i - r * cols;
        const x0 = 10 + (W - 20 - inRow * cellW) / 2;
        const cx = x0 + cellW * (c + 0.5);
        const base = top + r * rowH + (rowH - blok) / 2 + 104 * s;
        const wyr = wyroznij.includes(it.id);
        const lines = podziel(it.nazwa, maxCh);
        return (
          <g key={it.id}>
            {wyr && <rect x={cx - cellW / 2 + 4} y={base - it.wys * s - 12} width={cellW - 8} height={it.wys * s + 16 + lines.length * FS * 1.2 + 8} rx={14} fill="none" stroke={C.accent} strokeWidth={2.2} />}
            <SvgPart id={it.id} anchor={[cx, base - it.wys * s - 4]}>
              <rect x={cx - cellW / 2 + 6} y={base - 104 * s - 6} width={cellW - 12} height={104 * s + LAB} fill="transparent" />
              <g transform={`translate(${cx} ${base}) scale(${s})`}>
                <RysSprzetu id={it.id} />
              </g>
              <Tekst x={cx} y={base + 22} lines={lines} color={wyr ? C.accent : C.text} weight={600} />
            </SvgPart>
          </g>
        );
      })}
    </g>
  );
}

/* ───────────────────────── widok: piktogramy ───────────────────────── */

function Poznaj({ W, wyroznij }: { W: number; wyroznij: string[] }) {
  const gx = 8;
  const gy = 8;
  const cw = (W - 16) / 3;
  const ch = (H - 16) / 3;
  const r = Math.min(36, ch * 0.27, cw * 0.3);
  return (
    <g>
      {GHS.map((g, i) => {
        const cx = gx + cw * ((i % 3) + 0.5);
        const y0 = gy + ch * Math.floor(i / 3);
        const cy = y0 + 10 + r;
        const wyr = wyroznij.includes(g.id);
        const nazwa = g.karta;
        return (
          <SvgPart key={g.id} id={`ghs-${g.id}`} anchor={[cx + r * 0.95, cy - r * 0.95]}>
            <rect x={cx - cw / 2 + 4} y={y0 + 3} width={cw - 8} height={ch - 6} rx={14} fill={C.panel} stroke={wyr ? C.accent : C.line} strokeWidth={wyr ? 2.4 : 1} />
            <Piktogram id={g.id} x={cx} y={cy} r={r} />
            <Tekst x={cx} y={cy + r + 21} lines={nazwa} size={16} weight={600} color={wyr ? C.accent : C.text} lh={1.12} />
            <Tekst x={cx} y={cy + r + 21 + 2 * 17.9} lines={[`np. ${g.np}`]} size={15} color={C.muted} />
          </SvgPart>
        );
      })}
    </g>
  );
}

function Dopasuj({ W, motion }: { W: number; motion: boolean }) {
  const [trafione, setTrafione] = useState<string[]>([]);
  const [blad, setBlad] = useState<string | null>(null);
  const cel = PYTANIA.find((p) => !trafione.includes(p)) ?? null;
  const celInfo = GHS.find((g) => g.id === cel);
  const bladInfo = GHS.find((g) => g.id === blad);
  const ostatni = GHS.find((g) => g.id === trafione[trafione.length - 1]);
  const waski = W < 560;

  // siatka i kolumna z pytaniem
  const gw = waski ? W - 16 : Math.min(W * 0.58, 470);
  const gx = 8;
  const gy = waski ? 92 : 8;
  const gh = waski ? H - gy - 66 : H - 16;
  const cw = gw / 3;
  const ch = gh / 3;
  const r = Math.min(40, ch * 0.36, cw * 0.32);
  const px = waski ? 14 : gx + gw + 22;
  const pw = waski ? W - 28 : W - px - 14;
  const maxCh = Math.max(14, Math.floor(pw / (17.5 * 0.5)));

  const wybierz = (id: string) => {
    if (!cel || trafione.includes(id)) return;
    if (id === cel) {
      setTrafione((t) => [...t, id]);
      setBlad(null);
    } else setBlad(id);
  };
  const odNowa = () => {
    setTrafione([]);
    setBlad(null);
  };

  const opis = celInfo ? podziel(`${celInfo.opis}?`, maxCh) : [];
  const fb = bladInfo
    ? { t: `✗ To znak „${bladInfo.krotko}”. Szukaj dalej.`, c: C.plus }
    : ostatni
      ? { t: `✓ Dobrze: ${ostatni.krotko} (np. ${ostatni.np}).`, c: C.accent }
      : { t: "Stuknij znak, który pasuje do opisu.", c: C.muted };
  const fbLines = podziel(fb.t, maxCh);
  const koniec = !cel;

  return (
    <g>
      {/* pytanie */}
      {koniec ? (
        <Tekst x={px} y={waski ? 34 : 50} anchor="start" size={19} weight={700} color={C.accent} lines={podziel(`Wszystkie ${GHS.length} znaków dopasowane!`, maxCh)} />
      ) : (
        <>
          <Tekst x={px} y={waski ? 24 : 40} anchor="start" size={15.5} color={C.muted} lines={[`Znajdź znak substancji, która…`]} />
          <Tekst x={px} y={waski ? 50 : 72} anchor="start" size={17.5} weight={700} lines={opis} lh={1.22} />
        </>
      )}
      {!waski && (
        <Tekst x={px} y={72 + Math.max(2, opis.length) * 21 + 34} anchor="start" size={16} color={fb.c} lines={fbLines} lh={1.25} />
      )}
      <text x={waski ? W - 14 : px} y={waski ? 24 : H - 92} textAnchor={waski ? "end" : "start"} fontSize={15.5} fontFamily={FONT} fill={C.muted} pointerEvents="none">
        {`${trafione.length} z ${GHS.length}`}
      </text>

      {/* karty bez podpisów */}
      {UKLAD_DOPASUJ.map((id, i) => {
        const cx = gx + cw * ((i % 3) + 0.5);
        const cy = gy + ch * (Math.floor(i / 3) + 0.5);
        const ok = trafione.includes(id);
        const zly = blad === id;
        const g = GHS.find((x) => x.id === id)!;
        return (
          <g
            key={id}
            role="button"
            tabIndex={0}
            aria-label={ok ? `Znak: ${g.krotko} (dopasowany)` : `Znak ${i + 1}`}
            style={{ cursor: ok || koniec ? "default" : "pointer" }}
            onClick={(e) => {
              e.stopPropagation();
              wybierz(id);
            }}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                wybierz(id);
              }
            }}
          >
            <rect x={cx - cw / 2 + 4} y={cy - ch / 2 + 3} width={cw - 8} height={ch - 6} rx={14} fill={ok ? "rgba(200,242,87,0.08)" : C.panel} stroke={ok ? C.accent : zly ? C.plus : C.line} strokeWidth={ok || zly ? 2.4 : 1} />
            <g opacity={ok ? 0.75 : 1} style={{ transition: motion ? "opacity 0.3s" : undefined }}>
              <Piktogram id={id} x={cx} y={cy} r={r} />
            </g>
            {ok && (
              <g pointerEvents="none">
                <circle cx={cx + cw / 2 - 20} cy={cy - ch / 2 + 20} r={11} fill={C.accent} />
                <path d={`M${cx + cw / 2 - 25},${cy - ch / 2 + 20} l4,4 l7,-8`} fill="none" stroke={C.ink} strokeWidth={2.6} strokeLinecap="round" strokeLinejoin="round" />
              </g>
            )}
          </g>
        );
      })}

      {/* dół: informacja zwrotna (telefon) i „od nowa” */}
      {waski && !koniec && <Tekst x={14} y={H - 38} anchor="start" size={16} color={fb.c} lines={fbLines.slice(0, 2)} lh={1.2} />}
      {koniec && <Guzik x={waski ? 14 : px} y={waski ? H - 60 : H - 72} w={170} h={50} fs={19} label="Od nowa" onClick={odNowa} />}
    </g>
  );
}

/* ───────────────────────── scena ───────────────────────── */

export default function PiktogramyISzklo() {
  const scene = useScene();
  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const W = viewWidth(size, H, 420, 800, 640);
  const widokV = String(useSceneValue("widok", "szklo")) === "piktogramy" ? "piktogramy" : "szklo";
  const rodzinaV = clamp(Math.round(Number(useSceneValue("rodzina", 1)) || 1), 1, 5);
  const trybV = String(useSceneValue("tryb", "poznaj")) === "dopasuj" ? "dopasuj" : "poznaj";
  const wyroznij = String(useSceneValue("wyroznij", "") ?? "")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);

  const active = scene.active;
  const actItem = SPRZET.find((s) => s.id === active);
  const actGhs = GHS.find((g) => `ghs-${g.id}` === active);

  // „Odkrywaj”: wybrany element spoza bieżącego widoku – przestaw widok (efekt zależy tylko od wyboru)
  useEffect(() => {
    if (actItem) {
      if (actItem.rodzina !== rodzinaV) scene.setValue("rodzina", actItem.rodzina);
      if (widokV !== "szklo") scene.setValue("widok", "szklo");
    }
    if (actGhs) {
      if (trybV !== "poznaj") scene.setValue("tryb", "poznaj");
      if (widokV !== "piktogramy") scene.setValue("widok", "piktogramy");
    }
  }, [active]); // eslint-disable-line react-hooks/exhaustive-deps
  // uczeń sam przełączył rodzinę / tryb / widok – zdejmij wybór, który już nie jest widoczny
  useEffect(() => {
    if (actItem && actItem.rodzina !== rodzinaV) scene.setActive(null);
  }, [rodzinaV]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => {
    if (actGhs && trybV === "dopasuj") scene.setActive(null);
  }, [trybV]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => {
    if ((actItem && widokV !== "szklo") || (actGhs && widokV !== "piktogramy")) scene.setActive(null);
  }, [widokV]); // eslint-disable-line react-hooks/exhaustive-deps

  const widok = actItem ? "szklo" : actGhs ? "piktogramy" : widokV;
  const rodzina = actItem ? actItem.rodzina : rodzinaV;
  const tryb = actGhs ? "poznaj" : trybV;

  return (
    <SvgStage
      ref={svgRef}
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label={widok === "szklo" ? `Stół pracowni: rodzina ${rodzina} sprzętu laboratoryjnego` : "Dziewięć piktogramów zagrożeń GHS"}
    >
      {widok === "szklo" ? (
        <Szklo W={W} rodzina={rodzina} wyroznij={wyroznij} />
      ) : tryb === "dopasuj" ? (
        <Dopasuj W={W} motion={scene.motion > 0} />
      ) : (
        <Poznaj W={W} wyroznij={wyroznij} />
      )}
    </SvgStage>
  );
}
