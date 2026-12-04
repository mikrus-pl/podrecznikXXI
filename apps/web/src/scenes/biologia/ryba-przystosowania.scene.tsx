/**
 * Przystosowania ryby kostnoszkieletowej do życia w wodzie (2D, SVG) – okoń z lekcji `ryby-kostnoszkieletowe`.
 *
 * Okoń z boku (głowa po lewej) w toni: nad nim powierzchnia wody, pod nim dno. Elementy budowy można klikać;
 * pęcherz pławny widać w obrysie ciała „jak na prześwietleniu”. Położenie płetw jak w tabeli z lekcji: piersiowe tuż
 * za pokrywami skrzelowymi, brzuszne na spodzie ciała dalej ku tyłowi, grzbietowa na grzbiecie (u okonia dwie),
 * odbytowa między odbytem a płetwą ogonową, ogonowa na końcu ogona.
 *
 * Mechanizm pęcherza pławnego (`gaz`): więcej gazu → pęcherz większy → ciało mniej gęste niż woda → ryba się unosi
 * (aż do powierzchni); mniej gazu → pęcherz mniejszy → ciało gęstsze → ryba opada (aż do dna); „w sam raz” – ryba
 * zatrzymuje się tam, gdzie jest, i wisi w toni. Model uproszczony: prędkość stała, bez wpływu ciśnienia na objętość gazu.
 * Ruch trwa tylko do powierzchni albo dna – potem scena stoi. Przy ograniczeniu ruchu ryba od razu jest u celu.
 *
 * Elementy (id → YAML `parts`): "ksztalt-ciala", "luski", "pokrywa-skrzelowa", "pecherz-plawny", "linia-boczna",
 *   "pletwy-piersiowe", "pletwy-brzuszne", "pletwa-grzbietowa", "pletwa-ogonowa", "pletwa-odbytowa".
 * Stan (`controls` / `state` / `params`):
 *   gaz      ("rownowaga") – "mniej" | "rownowaga" | "wiecej": ilość gazu w pęcherzu pławnym,
 *   zaznacz  ("")          – co świeci akcentem: "parzyste" | "nieparzyste" | lista id po przecinku,
 *   pecherz  (true)        – rysuj pęcherz pławny i opis jego działania pod rysunkiem,
 *   skrzela  (false)       – pokaż łuki skrzelowe pod pokrywą (zawsze widać je, gdy wybrana jest pokrywa skrzelowa),
 *   napis    ("")          – podpis pod rysunkiem zamiast opisu pęcherza („|” łamie wiersz).
 * Zespół: B6c.
 */
import { useEffect, useRef, useState, type ReactNode } from "react";
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { B, clamp } from "./svg-wspolne";
import { useTween } from "./blona-plynna-mozaika-i-plazmoliza-wspolne";
import { OKON_KOTWICE, Okon, R, T, type OkonId } from "./ryba-przystosowania-wspolne";

const W = 600;
const H = 600;
const POW_Y = 54; // powierzchnia wody
const DNO_Y = 490;
const TX = 52;
const TY = 158; // ryba w połowie głębokości
const W_GORE = 92; // o ile ryba może się unieść (do powierzchni)
const W_DOL = 66; // …i opaść (do dna)
const V = 55; // jednostek na sekundę

const GRUPY: Record<string, OkonId[]> = {
  parzyste: ["pletwy-piersiowe", "pletwy-brzuszne"],
  nieparzyste: ["pletwa-grzbietowa", "pletwa-ogonowa", "pletwa-odbytowa"],
};

type Gaz = "mniej" | "rownowaga" | "wiecej";
const OPIS: Record<Gaz, { a: string; b: string }> = {
  wiecej: { a: "więcej gazu → pęcherz większy", b: "ciało mniej gęste niż woda → ryba się unosi" },
  rownowaga: { a: "gazu w sam raz", b: "ciało tak gęste jak woda → ryba wisi w toni" },
  mniej: { a: "mniej gazu → pęcherz mniejszy", b: "ciało gęstsze niż woda → ryba opada" },
};

/** Ryba unosi się albo opada ze stałą prędkością, aż dotrze do granicy; `klucz` (krok) – powrót na środek. */
function useDryf(kier: number, klucz: string, ruch: boolean) {
  const [st, setSt] = useState({ klucz, y: 0 });
  const yRef = useRef(0);
  if (st.klucz !== klucz) {
    yRef.current = 0;
    setSt({ klucz, y: 0 });
  }
  useEffect(() => {
    if (kier === 0) return;
    const cel = kier > 0 ? -W_GORE : W_DOL;
    if (!ruch) {
      yRef.current = cel;
      setSt((s) => ({ ...s, y: cel }));
      return;
    }
    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.05, Math.max(0, now - last) / 1000);
      last = now;
      const y = clamp(yRef.current - kier * V * dt, -W_GORE, W_DOL);
      yRef.current = y;
      setSt((s) => (s.klucz === klucz ? { ...s, y } : s));
      if (y > -W_GORE && y < W_DOL) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [kier, klucz, ruch]);
  return st.klucz === klucz ? st.y : 0;
}

function Roslina({ x, h, lustro = false }: { x: number; h: number; lustro?: boolean }) {
  const s = lustro ? -1 : 1;
  return (
    <g pointerEvents="none" opacity={0.55}>
      <path d={`M${x},${DNO_Y + 6} C${x - 10 * s},${DNO_Y - h * 0.4} ${x + 12 * s},${DNO_Y - h * 0.7} ${x - 2 * s},${DNO_Y - h}`} fill="none" stroke={R.roslina} strokeWidth={5} strokeLinecap="round" />
      <path d={`M${x + 14 * s},${DNO_Y + 6} C${x + 22 * s},${DNO_Y - h * 0.3} ${x + 6 * s},${DNO_Y - h * 0.5} ${x + 18 * s},${DNO_Y - h * 0.72}`} fill="none" stroke={R.roslina} strokeWidth={4} strokeLinecap="round" />
    </g>
  );
}

export default function RybaPrzystosowania() {
  const scene = useScene();
  const gazIn = useSceneValue<string>("gaz", "rownowaga");
  const zaznacz = String(useSceneValue<string>("zaznacz", "") ?? "");
  const pokazPecherz = useSceneValue<boolean>("pecherz", true) !== false;
  const pokazSkrzela = !!useSceneValue<boolean>("skrzela", false);
  const napis = String(useSceneValue<string>("napis", "") ?? "");
  const ruch = scene.motion > 0;

  const gaz: Gaz = !pokazPecherz ? "rownowaga" : gazIn === "wiecej" ? "wiecej" : gazIn === "mniej" ? "mniej" : "rownowaga";
  const kier = gaz === "wiecej" ? 1 : gaz === "mniej" ? -1 : 0;
  const dy = useDryf(kier, String(scene.step), ruch);
  const grubosc = useTween(gaz === "wiecej" ? 1.38 : gaz === "mniej" ? 0.6 : 1, 0.5, ruch);
  const wRuchu = kier !== 0 && dy > -W_GORE && dy < W_DOL;

  const swieci = new Set<string>(GRUPY[zaznacz] ?? zaznacz.split(",").map((s) => s.trim()));
  const hl = (id: OkonId) => scene.active === id || scene.focus === id || swieci.has(id);
  const owin = (id: OkonId, dzieci: ReactNode, glowny: boolean) => {
    const { znacznik, cel } = OKON_KOTWICE[id];
    const kreska = glowny && scene.showMarkers && scene.parts.has(id);
    return (
      <SvgPart key={`${id}${glowny ? "" : "-2"}`} id={id} anchor={glowny ? [znacznik[0], znacznik[1]] : undefined}>
        {dzieci}
        {kreska && <line x1={znacznik[0]} y1={znacznik[1]} x2={cel[0]} y2={cel[1]} stroke={hl(id) ? B.accent : B.muted} strokeWidth={1.6} strokeOpacity={0.8} pointerEvents="none" />}
      </SvgPart>
    );
  };

  const linie = napis ? napis.split("|").map((s) => s.trim()) : pokazPecherz ? [OPIS[gaz].a, OPIS[gaz].b] : [];
  // krótkie podpisy większe (telefon), długie mieszczą się w szerokości rysunku
  const rozmiar = Math.max(...linie.map((l) => l.length), 0) > 34 ? 24 : 26;
  const opis = `Okoń w toni wodnej. ${pokazPecherz ? `${OPIS[gaz].a}; ${OPIS[gaz].b}.` : ""}`;

  return (
    <SvgStage viewBox={`0 0 ${W} ${H}`} role="img" aria-label={opis}>
      {/* woda: powierzchnia, toń, dno */}
      <g pointerEvents="none">
        <rect x={0} y={POW_Y} width={W} height={DNO_Y - POW_Y + 10} fill={R.wodaTlo} />
        <path
          d={`M0,${POW_Y} ${Array.from({ length: 10 }, (_, i) => `Q${i * 60 + 15},${POW_Y - 7} ${i * 60 + 30},${POW_Y} T${i * 60 + 60},${POW_Y}`).join(" ")}`}
          fill="none"
          stroke={R.woda}
          strokeWidth={2.5}
          strokeOpacity={0.75}
        />
        <T x={W - 12} y={34} size={22} color={B.dim} anchor="end">
          powierzchnia wody
        </T>
        <path d={`M0,${DNO_Y + 4} C120,${DNO_Y - 8} 240,${DNO_Y + 10} 360,${DNO_Y} C460,${DNO_Y - 8} 540,${DNO_Y + 6} ${W},${DNO_Y - 2} L${W},${H} L0,${H} Z`} fill={R.dno} fillOpacity={0.5} />
      </g>
      <Roslina x={22} h={150} />
      <Roslina x={578} h={120} lustro />

      {/* okoń */}
      <g transform={`translate(${TX} ${(TY + dy).toFixed(1)})`}>
        <Okon hl={hl} owin={owin} pecherz={pokazPecherz ? grubosc : null} skrzela={pokazSkrzela || hl("pokrywa-skrzelowa")} />
        {wRuchu && (
          <g pointerEvents="none" transform={`translate(446 ${kier > 0 ? 44 : 222})`}>
            <path d={kier > 0 ? "M0,26 L0,-14 M-12,-2 L0,-16 L12,-2" : "M0,-26 L0,14 M-12,2 L0,16 L12,2"} fill="none" stroke={B.accent} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" />
          </g>
        )}
      </g>

      {/* podpis pod rysunkiem */}
      {linie.length > 0 && (
        <g>
          <T x={W / 2} y={linie.length > 1 ? 554 : 568} size={rozmiar} anchor="middle" color={napis || gaz !== "rownowaga" ? B.text : B.muted} weight={linie.length > 1 ? 400 : 700}>
            {linie[0]}
          </T>
          {linie[1] !== undefined && (
            <T x={W / 2} y={586} size={rozmiar} anchor="middle" color={napis || gaz !== "rownowaga" ? B.accent : B.muted} weight={700}>
              {linie[1]}
            </T>
          )}
        </g>
      )}
    </SvgStage>
  );
}
