/**
 * Fotosynteza i oddychanie rośliny (2D, SVG) – od ogółu do szczegółu: przekrój liścia → komórka → chloroplast,
 * potem bilans dnia i nocy. Suwaki światła, CO₂ i wody ustawiają tempo fotosyntezy według zasady czynnika
 * ograniczającego (tempo wyznacza składnik, którego jest najmniej): im większe tempo, tym więcej rombów glukozy
 * i bąbelków tlenu. Oddychanie trwa zawsze (stałe, umowne tempo 10), fotosynteza – tylko w świetle.
 * Dodatkowy krótki widok „nazwy” (systematyka): dwuimienne nazwy gatunków z tabeli w lekcji.
 * Ruch cząstek tylko przy `odtwarzaj` (pętla liczy czas od zera i po 30 s sama wyłącza przełącznik).
 *
 * Elementy (id → YAML `parts`):
 *   liść: "swiatlo", "skorka", "miekisz", "szparka", "wiazka";
 *   komórka: "sciana", "chloroplast", "wakuola", "jadro", "mitochondrium";
 *   chloroplast: "chloroplast", "substraty", "produkty", "swiatlo";
 *   bilans: "fotosynteza", "oddychanie";  panel pod rysunkiem: "tempo";
 *   nazwy: "rodzaj", "epitet".
 *   Kliknięcie elementu z innego widoku (tryb „Odkrywaj”) samo przełącza rysunek na właściwy widok.
 * Stan (`controls` / `state` / `params`):
 *   widok     ("lisc")  – "lisc" | "komorka" | "chloroplast" | "bilans" | "nazwy",
 *   swiatlo   (100)     – natężenie światła 0–100 %,
 *   co2       (100)     – dostępność dwutlenku węgla 0–100 %,
 *   woda      (100)     – dostępność wody 0–100 %,
 *   odtwarzaj (false)   – ruch cząstek,
 *   gatunek   ("wilk")  – widok „nazwy”: "wilk" | "pies" | "sosna" | "kosodrzewina" | "czlowiek" | "mniszek".
 * Model: tempo fotosyntezy = min(światło, CO₂, woda) w % największego; oddychanie = 10 (umownie, stale).
 */
import { useEffect, useRef, useState, type ReactElement } from "react";
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { B, FONT, clamp } from "./svg-wspolne";
import { FS, NAZWA_CZYNNIKA, Napis, ODDYCHANIE, P, Romb, Strzalka, WidokNazw, tempoFotosyntezy, wzdluz, type Czynnik, type Pt } from "./fotosynteza-i-oddychanie-wspolne";

type Widok = "lisc" | "komorka" | "chloroplast" | "bilans" | "nazwy";
const WIDOKI: readonly Widok[] = ["lisc", "komorka", "chloroplast", "bilans", "nazwy"];

/** widok, w którym leży dany element (dla trybu „Odkrywaj”) */
const WIDOK_ELEMENTU: Record<string, Widok> = {
  skorka: "lisc",
  miekisz: "lisc",
  szparka: "lisc",
  wiazka: "lisc",
  sciana: "komorka",
  wakuola: "komorka",
  jadro: "komorka",
  mitochondrium: "komorka",
  substraty: "chloroplast",
  produkty: "chloroplast",
  fotosynteza: "bilans",
  oddychanie: "bilans",
  rodzaj: "nazwy",
  epitet: "nazwy",
};

const TYTUL: Record<Widok, string> = {
  lisc: "przekrój liścia",
  komorka: "komórka liścia",
  chloroplast: "chloroplast",
  bilans: "liść: dzień i noc",
  nazwy: "",
};

/** Słońce albo księżyc (gdy światło = 0). */
function Slonce({ x, y, s }: { x: number; y: number; s: number }) {
  if (s <= 0)
    return (
      <g pointerEvents="none">
        <circle cx={x} cy={y} r={24} fill="#cfd3ea" />
        <circle cx={x + 11} cy={y - 7} r={21} fill="#14131f" />
      </g>
    );
  return <circle cx={x} cy={y} r={24} fill={P.swiatlo} fillOpacity={0.35 + 0.65 * (s / 100)} />;
}

export default function FotosyntezaIOddychanie() {
  const scene = useScene();
  const swiatlo = clamp(Number(useSceneValue<number>("swiatlo", 100)), 0, 100);
  const co2 = clamp(Number(useSceneValue<number>("co2", 100)), 0, 100);
  const woda = clamp(Number(useSceneValue<number>("woda", 100)), 0, 100);
  const rawWidok = useSceneValue<string>("widok", "lisc");
  const gatunek = useSceneValue<string>("gatunek", "wilk");
  const play = !!useSceneValue("odtwarzaj", false);

  let widok: Widok = WIDOKI.includes(rawWidok as Widok) ? (rawWidok as Widok) : "lisc";
  const a = scene.active;
  if (a && WIDOK_ELEMENTU[a]) widok = WIDOK_ELEMENTU[a]!;
  else if (a === "chloroplast" && widok !== "chloroplast") widok = "komorka";
  else if (a === "swiatlo" && (widok === "komorka" || widok === "nazwy")) widok = "lisc";
  else if (a === "tempo" && widok === "nazwy") widok = "lisc";

  const { tempo, ogranicza, v } = tempoFotosyntezy(swiatlo, co2, woda);

  // zegar ruchu cząstek: biegnie tylko przy „odtwarzaj”, liczy od zera, po 30 s sam się wyłącza
  const [t, setT] = useState(0);
  const setValue = useRef(scene.setValue);
  setValue.current = scene.setValue;
  const ruch = scene.motion > 0;
  useEffect(() => {
    if (!play || !ruch) return;
    let raf = 0;
    let lastDraw = 0;
    const t0 = performance.now();
    const loop = (now: number) => {
      const e = (now - t0) / 1000;
      if (e >= 30) {
        setValue.current("odtwarzaj", false);
        return;
      }
      if (now - lastDraw > 33) {
        lastDraw = now;
        setT(e);
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [play, ruch]);

  /** n cząstek na łamanej; przesuwają się z czasem (okres `okres` s) */
  const czastki = (droga: Pt[], n: number, okres: number, rysuj: (q: Pt, i: number) => ReactElement) =>
    Array.from({ length: n }, (_, i) => rysuj(wzdluz(droga, (i / n + 0.5 / n + t / okres) % 1), i));
  const ile = (max: number, x = tempo) => (x <= 0 ? 0 : Math.max(1, Math.round((x / 100) * max)));
  const kropkaCO2 = (q: Pt, i: number) => <circle key={`c${i}`} cx={q[0]} cy={q[1]} r={6} fill={P.co2} stroke="rgba(0,0,0,0.35)" />;
  const babelO2 = (q: Pt, i: number) => <circle key={`o${i}`} cx={q[0]} cy={q[1]} r={7} fill={P.tlen} fillOpacity={0.85} stroke="#ffd9dc" strokeWidth={1.5} />;
  const kroplaWody = (q: Pt, i: number) => <circle key={`w${i}`} cx={q[0]} cy={q[1]} r={5} fill={P.woda} stroke="rgba(0,0,0,0.35)" />;
  const promienie = (x0: number, dx: number, y1: number, y2: number, max: number, skos = 26) =>
    Array.from({ length: ile(max, swiatlo) }, (_, i) => <Strzalka key={i} a={[x0 + i * dx + skos, y1]} b={[x0 + i * dx, y2]} color={P.swiatlo} width={3} opacity={0.85} />);

  /* ───── widok 1: przekrój liścia ───── */
  const lisc = () => {
    const palisada = Array.from({ length: 10 }, (_, i) => 44 + i * 52);
    const gabka: Pt[] = [
      [70, 270],
      [128, 292],
      [186, 264],
      [240, 296],
      [362, 296],
      [404, 258],
      [536, 286],
    ];
    return (
      <>
        <SvgPart id="swiatlo" anchor={[112, 40]}>
          <Slonce x={52} y={46} s={swiatlo} />
          {promienie(160, 58, 14, 104, 7)}
        </SvgPart>
        <SvgPart id="skorka" anchor={[22, 122]}>
          {Array.from({ length: 10 }, (_, i) => (
            <rect key={`g${i}`} x={40 + i * 52} y={110} width={52} height={24} rx={6} fill={P.skorka} fillOpacity={0.3} stroke={P.skorka} strokeOpacity={0.7} />
          ))}
          {Array.from({ length: 10 }, (_, i) =>
            i === 4 ? null : i === 5 ? null : <rect key={`d${i}`} x={40 + i * 52} y={322} width={52} height={24} rx={6} fill={P.skorka} fillOpacity={0.3} stroke={P.skorka} strokeOpacity={0.7} />,
          )}
          <rect x={248} y={322} width={30} height={24} rx={6} fill={P.skorka} fillOpacity={0.3} stroke={P.skorka} strokeOpacity={0.7} />
          <rect x={322} y={322} width={30} height={24} rx={6} fill={P.skorka} fillOpacity={0.3} stroke={P.skorka} strokeOpacity={0.7} />
        </SvgPart>
        <SvgPart id="miekisz" anchor={[22, 190]}>
          {palisada.map((x, i) => (
            <g key={i}>
              <rect x={x} y={138} width={46} height={96} rx={12} fill={P.lisc} fillOpacity={0.22} stroke={P.lisc} strokeOpacity={0.8} />
              {[
                [11, 158],
                [35, 172],
                [11, 198],
                [35, 216],
              ].map(([dx, y], j) => (
                <ellipse key={j} cx={x + dx!} cy={y} rx={7} ry={10} fill={P.lisc} />
              ))}
              {i < ile(10) && <Romb x={x + 23} y={186} r={6} />}
            </g>
          ))}
          {gabka.map(([x, y], i) => (
            <g key={`s${i}`}>
              <circle cx={x} cy={y} r={27} fill={P.lisc} fillOpacity={0.18} stroke={P.lisc} strokeOpacity={0.7} />
              <ellipse cx={x - 9} cy={y - 6} rx={7} ry={9} fill={P.lisc} />
              <ellipse cx={x + 10} cy={y + 8} rx={7} ry={9} fill={P.lisc} />
            </g>
          ))}
        </SvgPart>
        <SvgPart id="wiazka" anchor={[500, 248]}>
          <circle cx={462} cy={290} r={28} fill="rgba(255,255,255,0.05)" stroke={B.muted} strokeWidth={2} />
          {[
            [452, 280],
            [472, 280],
            [452, 300],
            [472, 300],
          ].map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r={7} fill={P.woda} fillOpacity={0.25 + 0.75 * (woda / 100)} />
          ))}
          <Napis x={492} y={402} anchor="middle" color={P.woda} size={FS.small} weight={700}>
            woda z korzeni
          </Napis>
          <Strzalka a={[462, 378]} b={[462, 326]} color={P.woda} width={2.5} />
        </SvgPart>
        <SvgPart id="szparka" anchor={[226, 334]}>
          <ellipse cx={287} cy={334} rx={10} ry={14} fill={P.lisc} fillOpacity={0.75} stroke={P.skorka} />
          <ellipse cx={313} cy={334} rx={10} ry={14} fill={P.lisc} fillOpacity={0.75} stroke={P.skorka} />
          <Napis x={300} y={426} anchor="middle" size={FS.small}>
            aparat szparkowy
          </Napis>
        </SvgPart>
        <Napis x={268} y={384} anchor="end" color={P.co2} size={FS.txt} weight={700}>
          dwutlenek węgla ↑
        </Napis>
        <Napis x={332} y={384} color={P.tlen} size={FS.txt} weight={700}>
          ↓ tlen
        </Napis>
        <g pointerEvents="none">
          {czastki([[290, 400], [298, 345], [292, 312], [236, 246], [206, 200]], ile(7), 5, kropkaCO2)}
          {czastki([[352, 200], [330, 248], [308, 310], [303, 345], [312, 400]], ile(7), 5, babelO2)}
          {czastki([[462, 290], [420, 244], [352, 214], [300, 190]], ile(5), 5, kroplaWody)}
        </g>
      </>
    );
  };

  /* ───── widok 2: komórka ───── */
  const komorka = () => {
    const chl: [number, number, number][] = [
      [300, 78, -6],
      [445, 112, 30],
      [476, 250, 84],
      [430, 356, -24],
      [238, 366, 8],
      [140, 304, 70],
    ];
    const czynne = ile(chl.length);
    return (
      <>
        <SvgPart id="sciana" anchor={[70, 30]}>
          <rect x={70} y={22} width={460} height={392} rx={42} fill="rgba(95,174,98,0.07)" stroke={P.liscCiemny} strokeWidth={12} />
          <rect x={82} y={34} width={436} height={368} rx={32} fill="none" stroke={P.skorka} strokeOpacity={0.6} strokeWidth={2} />
        </SvgPart>
        <SvgPart id="wakuola" anchor={[330, 180]}>
          <ellipse cx={330} cy={240} rx={100} ry={82} fill={P.woda} fillOpacity={0.1} stroke={P.woda} strokeOpacity={0.5} strokeWidth={2} />
          <Napis x={330} y={248} anchor="middle" color={P.woda}>
            wakuola
          </Napis>
        </SvgPart>
        <SvgPart id="jadro" anchor={[196, 84]}>
          <circle cx={150} cy={112} r={42} fill={B.violet} fillOpacity={0.18} stroke={B.violet} strokeWidth={2} />
          <Napis x={150} y={120} anchor="middle" color={B.text}>
            jądro
          </Napis>
        </SvgPart>
        <SvgPart id="chloroplast" anchor={[352, 60]}>
          {chl.map(([x, y, r], i) => (
            <g key={i} transform={`rotate(${r} ${x} ${y})`}>
              <ellipse cx={x} cy={y} rx={40} ry={21} fill={P.lisc} fillOpacity={0.55} stroke={P.lisc} strokeWidth={2} />
              {[-18, 0, 18].map((d) => (
                <rect key={d} x={x + d - 6} y={y - 9} width={12} height={18} rx={3} fill={P.liscCiemny} />
              ))}
            </g>
          ))}
          <Napis x={300} y={138} anchor="middle" color={P.skorka}>
            chloroplast
          </Napis>
        </SvgPart>
        <SvgPart id="mitochondrium" anchor={[196, 200]}>
          {[
            [150, 208, -12],
            [336, 372, 6],
          ].map(([x, y, r], i) => (
            <g key={i} transform={`rotate(${r} ${x} ${y})`}>
              <ellipse cx={x} cy={y} rx={30} ry={15} fill={P.oddychanie} fillOpacity={0.3} stroke={P.oddychanie} strokeWidth={2} />
              <polyline points={[-20, -12, -4, 4, 12, 20].map((d, j) => `${x! + d},${y! + (j % 2 ? 7 : -7)}`).join(" ")} fill="none" stroke={P.oddychanie} strokeWidth={2} />
            </g>
          ))}
          <Napis x={88} y={256} color={P.oddychanie} size={FS.small}>
            mitochondrium
          </Napis>
        </SvgPart>
        {/* produkty przy pracujących chloroplastach: glukoza i tlen */}
        <g pointerEvents="none">
          {chl.slice(0, czynne).map(([x, y], i) => {
            const k = (i * 1.3 + t * 0.8) % (2 * Math.PI);
            const dx = x < 300 ? 1 : -1;
            return (
              <g key={i}>
                <Romb x={x + dx * 34} y={y + 26} r={6} />
                <circle cx={x + dx * 52 + 3 * Math.sin(k)} cy={y + 27 - 3 * Math.cos(k)} r={6} fill={P.tlen} fillOpacity={0.85} stroke="#ffd9dc" strokeWidth={1.5} />
              </g>
            );
          })}
        </g>
      </>
    );
  };

  /* ───── widok 3: chloroplast ───── */
  const chloroplast = () => (
    <>
      <SvgPart id="swiatlo" anchor={[486, 52]}>
        <Napis x={590} y={30} anchor="end" color={P.swiatlo} weight={700}>
          światło
        </Napis>
        {promienie(214, 42, 12, 96, 6, 18)}
      </SvgPart>
      <SvgPart id="chloroplast" anchor={[300, 120]}>
        <ellipse cx={300} cy={210} rx={176} ry={106} fill={P.lisc} fillOpacity={0.2} stroke={P.lisc} strokeWidth={3} />
        <ellipse cx={300} cy={210} rx={165} ry={95} fill="none" stroke={P.lisc} strokeOpacity={0.5} strokeWidth={1.5} />
        {[
          [196, 205],
          [252, 165],
          [300, 222],
          [352, 172],
          [404, 212],
        ].map(([x, y], i) => (
          <g key={i}>
            {[0, 1, 2, 3].map((j) => (
              <rect key={j} x={x! - 22} y={y! - 22 + j * 11} width={44} height={9} rx={4.5} fill={P.lisc} fillOpacity={0.35 + 0.65 * (swiatlo / 100)} />
            ))}
          </g>
        ))}
        <Napis x={300} y={286} anchor="middle" color={P.skorka} weight={700}>
          chlorofil
        </Napis>
      </SvgPart>
      <SvgPart id="substraty" anchor={[26, 200]}>
        <Napis x={14} y={96} color={P.co2} weight={700}>
          dwutlenek węgla
        </Napis>
        {Array.from({ length: ile(6, co2) }, (_, i) => (
          <circle key={i} cx={24 + i * 18} cy={116} r={6} fill={P.co2} fillOpacity={0.6} />
        ))}
        <Strzalka a={[70, 136]} b={[136, 166]} color={P.co2} width={2.5} />
        <Napis x={14} y={346} color={P.woda} weight={700}>
          woda
        </Napis>
        {Array.from({ length: ile(6, woda) }, (_, i) => (
          <circle key={i} cx={24 + i * 18} cy={312} r={5} fill={P.woda} fillOpacity={0.6} />
        ))}
        <Strzalka a={[70, 294]} b={[136, 254]} color={P.woda} width={2.5} />
      </SvgPart>
      <SvgPart id="produkty" anchor={[574, 200]}>
        <Napis x={590} y={100} anchor="end" color={P.glukoza} weight={700}>
          glukoza
        </Napis>
        <Strzalka a={[464, 166]} b={[530, 126]} color={P.glukoza} width={2.5} opacity={tempo > 0 ? 1 : 0.25} />
        <Napis x={590} y={346} anchor="end" color={P.tlen} weight={700}>
          tlen
        </Napis>
        <Strzalka a={[464, 254]} b={[530, 300]} color={P.tlen} width={2.5} opacity={tempo > 0 ? 1 : 0.25} />
      </SvgPart>
      <g pointerEvents="none">
        {czastki([[70, 136], [140, 168], [214, 196]], ile(4), 4, kropkaCO2)}
        {czastki([[70, 294], [140, 252], [214, 222]], ile(4), 4, kroplaWody)}
        {czastki([[392, 190], [470, 162], [540, 130]], ile(4), 4, (q, i) => (
          <Romb key={`g${i}`} x={q[0]} y={q[1]} />
        ))}
        {czastki([[392, 226], [470, 258], [545, 308]], ile(5), 4, babelO2)}
      </g>
      {/* zapis słowny jak w lekcji */}
      <Napis x={348} y={390} anchor="middle" color={B.muted} size={FS.small}>
        światło, chlorofil
      </Napis>
      <text x={300} y={420} textAnchor="middle" fontSize={FS.txt} fontWeight={700} fontFamily={FONT} pointerEvents="none">
        <tspan fill={P.co2}>dwutlenek węgla</tspan>
        <tspan fill={B.muted}> + </tspan>
        <tspan fill={P.woda}>woda</tspan>
        <tspan fill={B.text}> ⟶ </tspan>
        <tspan fill={P.glukoza}>glukoza</tspan>
        <tspan fill={B.muted}> + </tspan>
        <tspan fill={P.tlen}>tlen</tspan>
      </text>
    </>
  );

  /* ───── widok 4: bilans dnia i nocy ───── */
  const bilans = () => {
    const gr = (x: number) => 2.5 + (x / 100) * 13;
    const stoi = tempo <= 0;
    return (
      <>
        <g pointerEvents="none">
          <Slonce x={52} y={46} s={swiatlo} />
          <Napis x={90} y={54} color={swiatlo > 0 ? P.swiatlo : "#cfd3ea"} weight={700}>
            {swiatlo > 0 ? "dzień" : "noc"}
          </Napis>
          <path d="M300,60 C430,110 450,310 300,392 C150,310 170,110 300,60 Z" fill={P.lisc} fillOpacity={0.22} stroke={P.lisc} strokeWidth={3} />
          <line x1={300} y1={84} x2={300} y2={420} stroke={P.lisc} strokeWidth={3} />
        </g>
        <SvgPart id="fotosynteza" anchor={[226, 116]}>
          <Napis x={16} y={126} color={P.skorka} weight={700} opacity={stoi ? 0.5 : 1}>
            fotosynteza
          </Napis>
          <Napis x={16} y={158} color={P.co2} size={FS.small} weight={700} opacity={stoi ? 0.4 : 1}>
            CO₂
          </Napis>
          <Strzalka a={[20, 184]} b={[200, 184]} color={P.co2} width={gr(tempo)} opacity={stoi ? 0.2 : 1} dash={stoi ? "6 8" : undefined} />
          <Strzalka a={[200, 262]} b={[20, 262]} color={P.tlen} width={gr(tempo)} opacity={stoi ? 0.2 : 1} dash={stoi ? "6 8" : undefined} />
          <Napis x={16} y={306} color={P.tlen} size={FS.small} weight={700} opacity={stoi ? 0.4 : 1}>
            tlen
          </Napis>
          {stoi && (
            <>
              <Napis x={16} y={swiatlo <= 0 ? 219 : 231} color={B.text} size={FS.small} weight={700}>
                stoi
              </Napis>
              {swiatlo <= 0 && (
                <Napis x={16} y={243} color={B.text} size={FS.small}>
                  (brak światła)
                </Napis>
              )}
            </>
          )}
        </SvgPart>
        <SvgPart id="oddychanie" anchor={[374, 116]}>
          <Napis x={584} y={126} anchor="end" color={P.oddychanie} weight={700}>
            oddychanie
          </Napis>
          <Napis x={584} y={158} anchor="end" color={P.tlen} size={FS.small} weight={700}>
            tlen
          </Napis>
          <Strzalka a={[580, 184]} b={[400, 184]} color={P.tlen} width={gr(ODDYCHANIE)} />
          <Strzalka a={[400, 262]} b={[580, 262]} color={P.co2} width={gr(ODDYCHANIE)} />
          <Napis x={584} y={306} anchor="end" color={P.co2} size={FS.small} weight={700}>
            CO₂
          </Napis>
          <Napis x={584} y={340} anchor="end" size={FS.small}>
            w dzień i w nocy
          </Napis>
        </SvgPart>
      </>
    );
  };

  /* ───── panel pod rysunkiem ───── */
  const panelCzynnikow = () => {
    const rows: Czynnik[] = ["swiatlo", "co2", "woda"];
    const kolor: Record<Czynnik, string> = { swiatlo: P.swiatlo, co2: P.co2, woda: P.woda };
    const X0 = 112;
    const W = 300;
    return (
      <SvgPart id="tempo" anchor={[572, 458]}>
        <rect x={6} y={438} width={588} height={158} rx={14} fill={B.panel} stroke={B.line} />
        <Napis x={20} y={468} color={B.text} weight={700}>
          {`Tempo fotosyntezy: ${Math.round(tempo)}%${tempo >= 100 ? " – największe" : tempo <= 0 ? " – stoi" : ""}`}
        </Napis>
        {rows.map((k, i) => {
          const y = 482 + i * 36;
          const lim = ogranicza.includes(k);
          return (
            <g key={k}>
              <Napis x={20} y={y + 21} color={lim ? B.accent : B.muted} size={FS.small} weight={lim ? 700 : 400}>
                {NAZWA_CZYNNIKA[k]}
              </Napis>
              <rect x={X0} y={y} width={W} height={26} rx={8} fill="rgba(255,255,255,0.06)" />
              <rect x={X0} y={y} width={Math.max(0, (v[k] / 100) * W)} height={26} rx={8} fill={kolor[k]} fillOpacity={lim ? 0.95 : 0.5} />
              <Napis x={X0 + W + 8} y={y + 21} color={B.text} size={FS.small}>
                {`${Math.round(v[k])}%`}
              </Napis>
              {lim && (
                <Napis x={586} y={y + 21} anchor="end" color={B.accent} size={FS.small} weight={700}>
                  ogranicza
                </Napis>
              )}
            </g>
          );
        })}
        <line x1={X0 + (tempo / 100) * W} x2={X0 + (tempo / 100) * W} y1={476} y2={592} stroke={B.accent} strokeWidth={2.5} strokeDasharray="5 5" />
      </SvgPart>
    );
  };

  const panelBilansu = () => {
    const X0 = 212;
    const W = 300;
    const roznica = tempo - ODDYCHANIE;
    const wniosek = roznica > 0 ? "Liść oddaje tlen do powietrza." : roznica < 0 ? "Liść pobiera tlen z powietrza." : "Tyle samo tlenu powstaje, ile liść zużywa.";
    const wiersz = (y: number, nazwa: string, x: number, kolor: string) => (
      <g>
        <Napis x={20} y={y + 21} size={FS.small}>
          {nazwa}
        </Napis>
        <rect x={X0} y={y} width={W} height={26} rx={8} fill="rgba(255,255,255,0.06)" />
        <rect x={X0} y={y} width={(x / 100) * W} height={26} rx={8} fill={kolor} />
        <Napis x={X0 + W + 10} y={y + 21} color={B.text} size={FS.small} weight={700}>
          {String(Math.round(x))}
        </Napis>
      </g>
    );
    return (
      <SvgPart id="tempo" anchor={[572, 458]}>
        <rect x={6} y={438} width={588} height={158} rx={14} fill={B.panel} stroke={B.line} />
        <Napis x={20} y={468} color={B.text} weight={700}>
          Tlen (jednostki umowne)
        </Napis>
        {wiersz(482, "z fotosyntezy", tempo, P.tlen)}
        {wiersz(518, "do oddychania", ODDYCHANIE, P.oddychanie)}
        <Napis x={20} y={582} color={B.accent} weight={700}>
          {wniosek}
        </Napis>
      </SvgPart>
    );
  };

  const opis =
    widok === "nazwy"
      ? "Dwuimienne nazwy gatunków: nazwa rodzajowa i epitet gatunkowy."
      : `Fotosynteza, ${TYTUL[widok]}. Światło ${Math.round(swiatlo)}%, dwutlenek węgla ${Math.round(co2)}%, woda ${Math.round(woda)}%. Tempo fotosyntezy ${Math.round(tempo)}% największego${
          ogranicza.length ? `, ogranicza: ${ogranicza.map((k) => NAZWA_CZYNNIKA[k]).join(", ")}` : ""
        }. Oddychanie trwa stale.`;

  return (
    <SvgStage viewBox="0 0 600 600" role="img" aria-label={opis}>
      {widok === "nazwy" ? (
        <WidokNazw gatunek={gatunek} />
      ) : (
        <>
          {widok === "lisc" && lisc()}
          {widok === "komorka" && komorka()}
          {widok === "chloroplast" && chloroplast()}
          {widok === "bilans" && bilans()}
          {widok === "bilans" ? panelBilansu() : panelCzynnikow()}
        </>
      )}
    </SvgStage>
  );
}
