/**
 * Skrzynie 99 + 1 – cechy podzielności (SVG).
 *
 * Cecha 9 i 3: liczba to monety spakowane po systemie dziesiątkowym – skrzynie po 100 (setki), worki po 10 (dziesiątki),
 * luźne monety (jedności); większe rzędy to większe skrzynie (1000 = 999 + 1). Każda skrzynia to 99 + 1: 99 monet
 * rozdajemy równo dziewięciu piratom, zostaje 1 moneta. Każdy worek to 9 + 1. Na stole zostaje więc tyle monet,
 * ile wynosi suma cyfr – i to ona rozstrzyga o podzielności przez 9 (a skoro 9, 99, 999 dzielą się też przez 3 – i przez 3).
 * Etapy: 0 – spakowane, 1 – rozdane po 99 i 9, na stół trafiają pozostałe monety, 2 – monety ze stołu w grupach po 9 (po 3).
 *
 * Cecha 2, 5, 10 i 4: liczba rozbita na pełne dziesiątki (setki) i końcówkę; pełne zawsze się rozdzielą
 * (10 = 2 · 5, 100 = 4 · 25), więc o reszcie decyduje ostatnia cyfra (dwie ostatnie cyfry).
 *
 * Cyfry liczby u góry mają strzałki ▲▼ – można zmieniać każdą cyfrę osobno.
 *
 * Elementy (id → YAML `parts`): liczba, rozklad, skrzynie, stol, reszta, pelne, koncowka.
 * Stan: liczba (1–99 999), cecha ("9" | "3" | "2" | "5" | "10" | "4"), etap (0–2; tylko cecha 9 i 3).
 */
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { P, useElementSize, viewWidth } from "./plansza";
import { RZEDY, fmt } from "./wspolne-2d";
import { T, clampInt } from "./prostokaty-dzielnikow-wspolne";

const H = 470;
const MONETA = RZEDY[0].kolor; // moneta = jedność (żółta, jak w kl. IV)
const NAZWY = ["jedności", "dziesiątki", "setki", "tysiące", "dz. tysięcy"];
const KOLOR_RZEDU = (place: number) => RZEDY[Math.min(3, place)]!.kolor;
const KSZTALT: Record<number, [number, number]> = { 2: [1, 2], 3: [1, 3], 4: [2, 2], 5: [1, 5], 9: [3, 3], 10: [2, 5] };

/** Rozmieszczenie monet w grupach po k (kolumny × wiersze z KSZTALT), z zawijaniem w obszarze. */
function grupy(count: number, k: number, x0: number, y0: number, w: number, h: number) {
  const [gc, gr] = KSZTALT[k] ?? [1, k];
  const ng = Math.ceil(count / k);
  let sp = 17;
  let perRow = 1;
  for (; sp >= 9; sp -= 1) {
    const bw = gc * sp + sp * 0.7;
    perRow = Math.max(1, Math.floor(w / bw));
    const rowsNeeded = Math.ceil(ng / perRow);
    if (rowsNeeded * (gr * sp + sp * 0.7) <= h) break;
  }
  const bw = gc * sp + sp * 0.7;
  const bh = gr * sp + sp * 0.7;
  const used = Math.min(ng, perRow);
  const ox = x0 + (w - used * bw + sp * 0.7) / 2;
  const rows = Math.ceil(ng / perRow);
  const oy = y0 + (h - rows * bh + sp * 0.7) / 2;
  const slot = (i: number) => {
    const g = Math.floor(i / k);
    const j = i % k;
    const gx = ox + (g % perRow) * bw;
    const gy = oy + Math.floor(g / perRow) * bh;
    return { x: gx + (j % gc) * sp + sp / 2, y: gy + Math.floor(j / gc) * sp + sp / 2, g };
  };
  const box = (g: number) => ({ x: ox + (g % perRow) * bw - sp * 0.3, y: oy + Math.floor(g / perRow) * bh - sp * 0.3, w: gc * sp + sp * 0.6, h: gr * sp + sp * 0.6 });
  return { slot, box, r: sp * 0.4 };
}

export default function Skrzynie99() {
  const scene = useScene();
  const liczba = clampInt(useSceneValue("liczba", 342), 1, 99999, 342);
  const cechaRaw = String(useSceneValue("cecha", "9"));
  const cecha = ["9", "3", "2", "5", "10", "4"].includes(cechaRaw) ? Number(cechaRaw) : 9;
  const etap = clampInt(useSceneValue("etap", 0), 0, 2, 0);
  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const W = viewWidth(size, H, 400, 900);
  const narrow = W < 560;
  const sel = scene.active ?? scene.focus;

  const s = String(liczba);
  const len = s.length;
  const cyfry = s.split("").map((c, i) => ({ d: Number(c), place: len - 1 - i, i }));
  const suma = cyfry.reduce((a, c) => a + c.d, 0);
  const sumaCyfr = cecha === 9 || cecha === 3;

  /* kolumny rzędów (wspólne dla cyfr u góry i skrzyń) */
  const colW = Math.min(150, (W - 32) / len);
  const cx0 = (W - colW * len) / 2;
  const colX = (i: number) => cx0 + i * colW + colW / 2;

  /* strzałki ▲▼ przy cyfrach */
  const ustaw = (i: number, delta: number) => {
    const arr = s.split("").map(Number);
    arr[i] = (arr[i]! + delta + 10) % 10;
    let v = Number(arr.join(""));
    if (v < 1) v = 1;
    scene.setValue("liczba", v);
  };
  const strzalka = (i: number, up: boolean, y: number) => (
    <g
      key={`${up ? "u" : "d"}${i}`}
      role="button"
      tabIndex={0}
      aria-label={`${up ? "zwiększ" : "zmniejsz"} cyfrę ${NAZWY[len - 1 - i]}`}
      style={{ cursor: "pointer" }}
      onClick={(e) => {
        e.stopPropagation();
        ustaw(i, up ? 1 : -1);
      }}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          ustaw(i, up ? 1 : -1);
        }
      }}
    >
      <rect x={colX(i) - 20} y={y - 11} width={40} height={22} fill="transparent" />
      <path d={up ? `M${colX(i) - 8},${y + 4} L${colX(i)},${y - 5} L${colX(i) + 8},${y + 4} Z` : `M${colX(i) - 8},${y - 4} L${colX(i)},${y + 5} L${colX(i) + 8},${y - 4} Z`} fill={P.muted} fillOpacity={0.75} />
    </g>
  );

  /* podział na pełne i końcówkę (cechy 2, 5, 10, 4) */
  const kon = cecha === 4 ? 2 : 1;
  const ostatnie = sumaCyfr ? 0 : Math.min(len, kon);
  const splitAt = len - ostatnie; // indeks pierwszej cyfry końcówki
  const koncowka = liczba % (cecha === 4 ? 100 : 10);
  const pelne = Math.floor(liczba / (cecha === 4 ? 100 : 10));

  const yDig = 56;
  const cyfraKolor = (place: number, i: number) => (sumaCyfr ? KOLOR_RZEDU(place) : i >= splitAt ? MONETA : P.muted);

  /* ── wspólne: liczba u góry ── */
  const gora = (
    <SvgPart id="liczba" anchor={[colX(len - 1) + 34, yDig - 30]}>
      <g>
        {cyfry.map((c) => (
          <g key={c.i}>
            {strzalka(c.i, true, yDig - 38)}
            <T x={colX(c.i)} y={yDig + 12} fs={narrow ? 34 : 38} weight={700} fill={cyfraKolor(c.place, c.i)}>
              {c.d}
            </T>
            {strzalka(c.i, false, yDig + 30)}
          </g>
        ))}
        {!sumaCyfr && splitAt > 0 && <line x1={cx0 + splitAt * colW} x2={cx0 + splitAt * colW} y1={yDig - 26} y2={yDig + 22} stroke={P.accent} strokeWidth={3} strokeLinecap="round" />}
      </g>
    </SvgPart>
  );

  const k = cecha;

  if (!sumaCyfr) {
    /* ───────── cechy 2, 5, 10, 4 ───────── */
    const reszta = koncowka % k;
    const dzieli = reszta === 0;
    const jedn = cecha === 4 ? "setek" : "dziesiątek";
    const baza = cecha === 4 ? 100 : 10;
    const czemu = cecha === 4 ? "100 = 4 · 25" : cecha === 10 ? "10 = 10 · 1" : cecha === 5 ? "10 = 5 · 2" : "10 = 2 · 5";
    const boxL = { x: 16, y: 104, w: narrow ? W * 0.56 - 22 : W * 0.6 - 22, h: 138 };
    const boxR = { x: boxL.x + boxL.w + 12, y: 104, w: W - 16 - (boxL.x + boxL.w + 12), h: 138 };
    const tab = { x: 20, y: 262, w: W - 40, h: 112 };
    const G = grupy(koncowka, k, tab.x + 8, tab.y + 8, tab.w - 16, tab.h - 16);
    const fullG = Math.floor(koncowka / k);
    const opisKonc = cecha === 4 ? `końcówka ${String(koncowka).padStart(2, "0")}` : `ostatnia cyfra ${koncowka}`;
    const werdykt = `${koncowka} : ${k} = ${Math.floor(koncowka / k)} r. ${reszta}`;
    return (
      <SvgStage ref={svgRef} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Liczba ${liczba}: podzielność przez ${k}`}>
        <style>{`.sk-coin { transition: transform .5s cubic-bezier(.3,.7,.2,1); } @media (prefers-reduced-motion: reduce) { .sk-coin { transition: none; } }`}</style>
        {gora}

        <SvgPart id="pelne" anchor={[boxL.x + boxL.w - 12, boxL.y + 12]}>
          <rect x={boxL.x} y={boxL.y} width={boxL.w} height={boxL.h} rx={14} fill="rgba(242,241,248,0.05)" stroke={P.faint} />
          <T x={boxL.x + boxL.w / 2} y={boxL.y + 32} fs={narrow ? 17 : 19} weight={700} fill={P.text}>
            {pelne > 0 ? `${fmt(pelne)} ${jedn}` : `brak pełnych ${jedn}`}
          </T>
          {pelne > 0 && (
            <T x={boxL.x + boxL.w / 2} y={boxL.y + 60} fs={narrow ? 17 : 17} fill={P.muted}>
              {`= ${fmt(pelne)} · ${baza}`}
            </T>
          )}
          <T x={boxL.x + boxL.w / 2} y={boxL.y + 92} fs={narrow ? 17 : 16} fill={P.muted}>
            {czemu}
          </T>
          <T x={boxL.x + boxL.w / 2} y={boxL.y + 118} fs={narrow ? 17 : 16} weight={600} fill={P.accent}>
            zawsze dzielą się przez {k}
          </T>
        </SvgPart>

        <SvgPart id="koncowka" anchor={[boxR.x + boxR.w - 12, boxR.y + 12]}>
          <rect x={boxR.x} y={boxR.y} width={boxR.w} height={boxR.h} rx={14} fill={MONETA} fillOpacity={0.06} stroke={MONETA} strokeOpacity={0.5} />
          <T x={boxR.x + boxR.w / 2} y={boxR.y + 32} fs={narrow ? 17 : 19} weight={700} fill={MONETA}>
            {`+ ${koncowka}`}
          </T>
          <T x={boxR.x + boxR.w / 2} y={boxR.y + 60} fs={narrow ? 17 : 16} fill={P.muted}>
            {cecha === 4 ? "dwie ostatnie" : "ostatnia cyfra"}
          </T>
          <T x={boxR.x + boxR.w / 2} y={boxR.y + 82} fs={narrow ? 17 : 16} fill={P.muted}>
            {cecha === 4 ? "cyfry" : ""}
          </T>
          <T x={boxR.x + boxR.w / 2} y={boxR.y + 118} fs={narrow ? 17 : 16} weight={600} fill={P.text}>
            o tym decyduje
          </T>
        </SvgPart>

        <SvgPart id="stol" anchor={[tab.x + tab.w - 10, tab.y + 10]}>
          <rect x={tab.x} y={tab.y} width={tab.w} height={tab.h} rx={14} fill="rgba(242,241,248,0.035)" stroke={P.faint} />
          {koncowka === 0 && (
            <T x={W / 2} y={tab.y + tab.h / 2 + 6} fs={16} fill={P.muted}>
              końcówka 0 – nic nie zostaje
            </T>
          )}
          {Array.from({ length: fullG }, (_, g) => {
            const b = G.box(g);
            return <rect key={`g${g}`} x={b.x} y={b.y} width={b.w} height={b.h} rx={8} fill="none" stroke={P.accent} strokeOpacity={0.7} strokeWidth={1.5} />;
          })}
          {Array.from({ length: koncowka }, (_, i) => {
            const p = G.slot(i);
            const luzem = p.g >= fullG;
            return <circle key={i} className="sk-coin" cx={0} cy={0} r={G.r} fill={luzem ? P.warn : MONETA} fillOpacity={0.9} style={{ transform: `translate(${p.x}px, ${p.y}px)` }} />;
          })}
        </SvgPart>

        <SvgPart id="reszta" anchor={[W - 26, H - 52]}>
          <g>
            <T x={W / 2} y={H - 52} fs={narrow ? 16 : 18} weight={600} fill={P.text}>
              {`${opisKonc}: ${werdykt}`}
            </T>
            <T x={W / 2} y={H - 22} fs={narrow ? 17 : 19} weight={700} fill={dzieli ? P.accent : P.warn}>
              {dzieli ? `${fmt(liczba)} dzieli się przez ${k}` : `${fmt(liczba)} nie dzieli się przez ${k}`}
            </T>
          </g>
        </SvgPart>
      </SvgStage>
    );
  }

  /* ───────── cechy 9 i 3: skrzynie 99 + 1 ───────── */
  const yHead = 112;
  const yBox = 146;
  const boxArea = 104;
  const tab = { x: 20, y: 262, w: W - 40, h: 120 };
  const G = grupy(suma, k, tab.x + 8, tab.y + 8, tab.w - 16, tab.h - 16);

  // pojemniki i monety
  type Moneta = { id: string; x0: number; y0: number };
  const monety: Moneta[] = [];
  const pojemniki: { key: string; place: number; x: number; y: number; w: number; h: number }[] = [];
  cyfry.forEach((c) => {
    const cols = 3;
    const cell = Math.min(34, (colW - 10) / cols);
    const gw = cols * cell;
    const ox = colX(c.i) - gw / 2;
    for (let j = 0; j < c.d; j++) {
      const x = ox + (j % cols) * cell;
      const y = yBox + Math.floor(j / cols) * cell;
      if (c.place === 0) monety.push({ id: `j${j}`, x0: x + cell / 2, y0: y + cell / 2 });
      else {
        pojemniki.push({ key: `${c.place}-${j}`, place: c.place, x: x + 3, y: y + 3, w: cell - 6, h: cell - 6 });
        monety.push({ id: `${c.place}-${j}`, x0: x + cell - 8, y0: y + cell - 8 });
      }
    }
  });
  const fullG = Math.floor(suma / k);
  const reszta = suma % k;
  const zapisSumy = cyfry.map((c) => c.d).join(" + ");

  let linia1: string;
  let linia2: string;
  if (etap === 0) {
    linia1 = `${fmt(liczba)} = ${cyfry.map((c) => (c.place === 0 ? String(c.d) : `${c.d} · ${fmt(10 ** c.place)}`)).join(" + ")}`;
    linia2 = `każda skrzynia i każdy worek mają w środku 1 monetę „ponad” ${k === 9 ? "dziewiątki" : "trójki"}`;
  } else if (etap === 1) {
    linia1 = `na stole: ${zapisSumy} = ${suma} ${suma === 1 ? "moneta" : "monet"}`;
    linia2 = "zostało tyle monet, ile wynosi suma cyfr";
  } else {
    linia1 = `${suma} : ${k} = ${Math.floor(suma / k)} r. ${reszta}`;
    linia2 = reszta === 0 ? `${fmt(liczba)} dzieli się przez ${k}` : `${fmt(liczba)} nie dzieli się przez ${k} – reszta ${reszta}`;
  }

  return (
    <SvgStage ref={svgRef} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Liczba ${liczba}: suma cyfr ${suma}, podzielność przez ${k}`}>
      <style>{`
        .sk-coin { transition: transform .7s cubic-bezier(.3,.7,.2,1); }
        .sk-box { transition: opacity .5s; }
        @media (prefers-reduced-motion: reduce) { .sk-coin, .sk-box { transition: none; } }
      `}</style>
      {gora}

      {/* klik w pojemniki = następny etap (pod rysunkiem pojemników, który nie łapie kliknięć) */}
      <rect
        x={cx0}
        y={yBox - 6}
        width={colW * len}
        height={boxArea}
        fill="transparent"
        style={{ cursor: "pointer" }}
        onClick={(e) => {
          e.stopPropagation();
          scene.setValue("etap", (etap + 1) % 3);
        }}
      />

      {/* nagłówki kolumn: co jest w środku */}
      <SvgPart id="rozklad" anchor={[colX(0) - colW / 2 + 14, yHead - 18]}>
        {cyfry.map((c) => {
          const fsH = narrow || len > 3 ? 15 : 15;
          const l1 = etap === 0 ? NAZWY[c.place] : c.place === 0 ? "monety" : fmt(10 ** c.place);
          const l2 = etap === 0 ? "" : c.place === 0 ? "luzem" : `= ${fmt(10 ** c.place - 1)} + 1`;
          return (
            <g key={c.i}>
              <T x={colX(c.i)} y={yHead} fs={fsH} weight={600} fill={KOLOR_RZEDU(c.place)}>
                {l1}
              </T>
              {l2 && (
                <T x={colX(c.i)} y={yHead + 17} fs={fsH} fill={P.muted}>
                  {l2}
                </T>
              )}
            </g>
          );
        })}
      </SvgPart>

      {/* pojemniki */}
      <SvgPart id="skrzynie" anchor={[colX(0) + 10, yBox - 2]}>
        <g pointerEvents="none">
        {pojemniki.map((p) => {
          const col = KOLOR_RZEDU(p.place);
          const rozdane = etap >= 1;
          return (
            <g key={p.key} className="sk-box" opacity={rozdane ? 0.32 : 1}>
              {p.place === 1 ? (
                <path
                  d={`M${p.x + p.w * 0.3},${p.y + p.h * 0.18} L${p.x + p.w * 0.7},${p.y + p.h * 0.18} Q${p.x + p.w},${p.y + p.h * 0.55} ${p.x + p.w * 0.86},${p.y + p.h} L${p.x + p.w * 0.14},${p.y + p.h} Q${p.x},${p.y + p.h * 0.55} ${p.x + p.w * 0.3},${p.y + p.h * 0.18} Z`}
                  fill={col}
                  fillOpacity={0.22}
                  stroke={col}
                  strokeWidth={1.6}
                />
              ) : (
                <>
                  <rect x={p.x} y={p.y + p.h * 0.12} width={p.w} height={p.h * 0.88} rx={3} fill={col} fillOpacity={0.22} stroke={col} strokeWidth={1.6} />
                  <line x1={p.x} x2={p.x + p.w} y1={p.y + p.h * 0.38} y2={p.y + p.h * 0.38} stroke={col} strokeWidth={1.4} />
                </>
              )}
              {rozdane && <path d={`M${p.x + p.w * 0.28},${p.y + p.h * 0.6} l${p.w * 0.16},${p.h * 0.16} l${p.w * 0.3},-${p.h * 0.34}`} fill="none" stroke={P.text} strokeWidth={1.8} />}
            </g>
          );
        })}
        </g>
        {etap >= 1 && (
          <T x={W / 2} y={yBox + boxArea + 8} fs={narrow ? 17 : 14} fill={P.muted}>
            {k === 9 ? "99 i 9 rozdane równo między 9 piratów ✓" : "99 = 3 · 33 i 9 = 3 · 3 – też dzielą się przez 3 ✓"}
          </T>
        )}
      </SvgPart>

      {/* stół */}
      <SvgPart id="stol" anchor={[tab.x + tab.w - 10, tab.y + 10]}>
        <rect x={tab.x} y={tab.y} width={tab.w} height={tab.h} rx={14} fill="rgba(242,241,248,0.035)" stroke={P.faint} strokeDasharray={etap === 0 ? "5 5" : undefined} />
        {etap === 0 && (
          <T x={W / 2} y={tab.y + tab.h / 2 + 6} fs={15} fill={P.dim}>
            stół – tu trafią monety, których nie da się rozdać od razu
          </T>
        )}
        {etap === 2 &&
          Array.from({ length: fullG }, (_, g) => {
            const b = G.box(g);
            return <rect key={`g${g}`} x={b.x} y={b.y} width={b.w} height={b.h} rx={8} fill={P.accent} fillOpacity={0.08} stroke={P.accent} strokeOpacity={0.8} strokeWidth={1.6} />;
          })}
      </SvgPart>

      {/* monety (nad wszystkim, żeby było widać, jak jadą na stół) */}
      <g pointerEvents="none">
        {monety.map((m, i) => {
          const p = G.slot(i);
          const naStole = etap >= 1;
          const luzem = etap === 2 && p.g >= fullG;
          const x = naStole ? p.x : m.x0;
          const y = naStole ? p.y : m.y0;
          return (
            <circle
              key={m.id}
              className="sk-coin"
              cx={0}
              cy={0}
              r={naStole ? G.r : 6}
              fill={luzem ? P.warn : MONETA}
              stroke="#0b0a17"
              strokeWidth={1}
              style={{ transform: `translate(${x}px, ${y}px)`, transitionDelay: naStole ? `${i * 0.03}s` : "0s" }}
            />
          );
        })}
      </g>

      {/* opis */}
      <SvgPart id="reszta" anchor={[W - 26, H - 56]}>
        <g>
          <T x={W / 2} y={H - 50} fs={etap === 0 && len > 3 ? (narrow ? 15 : 16) : narrow ? 19 : 18} weight={700} fill={etap === 2 ? (reszta === 0 ? P.accent : P.warn) : P.text}>
            {linia1}
          </T>
          <T x={W / 2} y={H - 22} fs={narrow ? 17 : 16} fill={etap === 2 ? (reszta === 0 ? P.accent : P.warn) : P.muted}>
            {linia2}
          </T>
        </g>
      </SvgPart>

    </SvgStage>
  );
}
