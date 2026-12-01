// zespół: b5
/**
 * Nasiona: podróż i kiełkowanie (2D, SVG) – dwa widoki jednej sceny (`widok`):
 *
 *  "rozsiewanie"  – cztery sposoby rozprzestrzeniania się nasion (`sposob`), w każdym jeden przykład w ruchu
 *                   (przycisk w scenie „Puść nasiona”, ok. 5 s: start / pauza / dalej / jeszcze raz):
 *                   wiatr – owocki mniszka z puchem (aparatem lotnym) unoszą się z wiatrem;
 *                   zwierzeta – kos zjada owoc jarzębiny i odlatuje; nasiono wypada daleko od drzewa z odchodami
 *                     (w rogu – owoc łopianu z haczykami, który czepia się sierści);
 *                   woda – owocki olchy spadają do strumienia i płyną z prądem;
 *                   samorzutnie – dojrzała torebka niecierpka pęka i wyrzuca nasiona.
 *  "doswiadczenie" – doświadczenie z kiełkowaniem fasoli: cztery szalki z watą i trzema nasionami:
 *                   A – mokra wata, 22 °C, światło; B – sucha wata, 22 °C, światło; C – mokra wata, 22 °C, ciemność
 *                   (szafka); D – mokra wata, 4 °C, ciemność (lodówka). Suwak `dzien` (0–7) i przycisk „Kolejne dni”.
 *                   Wynik (tempo umowne): A i C kiełkują tak samo (C – blade, wyciągnięte siewki bez światła),
 *                   B nie pęcznieje i nie kiełkuje, D pęcznieje, ale nie kiełkuje. `czynnik` wybiera porównywaną parę
 *                   (woda: A–B, światło: A–C, temperatura: C–D), reszta przygasa, a pary dostają podpisy
 *                   „kontrolna” i „badawcza”. Lodówka jest ciemna, dlatego temperaturę porównujemy z szalką C.
 * Proporcje umowne, tempo wzrostu przybliżone (fasola w 22 °C: korzeń po ok. 2 dniach).
 *
 * Elementy (id → YAML `parts`):
 *   rozsiewanie: "roslina", "przystosowanie", "nasiona", "droga";
 *   doswiadczenie: "szalka-a", "szalka-b", "szalka-c", "szalka-d", "licznik".
 * Stan (`params` / `state` / `controls`):
 *   widok   ("rozsiewanie") – "rozsiewanie" | "doswiadczenie",
 *   sposob  ("wiatr")       – "wiatr" | "zwierzeta" | "woda" | "samorzutnie",
 *   koniec  (false)         – rozsiewanie: stan końcowy (nasiona już na miejscu) bez odtwarzania,
 *   dzien   (0)             – 0…7 (najlepiej suwak w `controls` – przycisk w scenie go przesuwa),
 *   czynnik ("wszystko")    – "wszystko" | "woda" | "swiatlo" | "temperatura".
 */
import { useEffect, useRef, useState } from "react";
import { SvgPart, SvgStage, seeded, useScene, useSceneValue } from "../kit";
import { B, clamp, lerp } from "./svg-wspolne";
import { Guzik, Napis, napisGuzika, usePlay } from "./kosc-laboratorium-wspolne";

const N = {
  ziemia: "#6a5540",
  lodyga: "#5f9a52",
  lisc: "#6fae5c",
  puch: "#f2efe6",
  owoc: "#c9a06a",
  jarzebina: "#e0603a",
  ptak: "#3a3638",
  dziob: "#e8b04a",
  woda: B.cyan,
  fasola: "#9a4a32",
  korzen: "#f1e6cc",
  blady: "#e8dc8a",
  wata: "#e9e7e1",
} as const;

/* ───────────── rozsiewanie ───────────── */

const OPISY: Record<string, { tytul: string; jak: string; przyklady: string }> = {
  wiatr: { tytul: "Wiatr", jak: "lekkie owoce z puchem albo skrzydełkiem", przyklady: "np. mniszek, klon, brzoza, sosna" },
  zwierzeta: { tytul: "Zwierzęta", jak: "soczyste owoce do zjedzenia albo haczyki", przyklady: "np. jarzębina, wiśnia, łopian, dąb" },
  woda: { tytul: "Woda", jak: "lekkie owoce z powietrzem – unoszą się na wodzie", przyklady: "np. olcha, grzybień, kokos" },
  samorzutnie: { tytul: "Sama roślina", jak: "owoc pęka i wyrzuca nasiona", przyklady: "np. niecierpek, groch, fiołek" },
};

const ZIEMIA_Y = 470;

function Mniszek({ t }: { t: number }) {
  const rnd = seeded(3);
  const nasiona = Array.from({ length: 12 }, (_, i) => ({ a: (i / 12) * Math.PI * 2, d: rnd() * 1.4, dx: 190 + rnd() * 200, h: 70 + rnd() * 90 }));
  return (
    <>
      <SvgPart id="roslina" anchor={[70, 300]}>
        {[-1, 1].map((s) => (
          <path key={s} d={`M 100 ${ZIEMIA_Y} C ${100 + s * 30} ${ZIEMIA_Y - 10}, ${100 + s * 60} ${ZIEMIA_Y - 24}, ${100 + s * 80} ${ZIEMIA_Y - 16} C ${100 + s * 50} ${ZIEMIA_Y - 2}, ${100 + s * 24} ${ZIEMIA_Y}, 100 ${ZIEMIA_Y} Z`} fill={N.lisc} />
        ))}
        <path d={`M 100 ${ZIEMIA_Y} C 96 ${ZIEMIA_Y - 80}, 108 ${ZIEMIA_Y - 140}, 104 ${ZIEMIA_Y - 200}`} fill="none" stroke={N.lodyga} strokeWidth={4} />
        <circle cx={104} cy={ZIEMIA_Y - 206} r={6} fill={N.owoc} />
      </SvgPart>
      <SvgPart id="nasiona" anchor={[104, 220]}>
        {nasiona.map((n, i) => {
          const u = clamp((t - n.d) / 3.4, 0, 1);
          const x0 = 104 + Math.cos(n.a) * 34;
          const y0 = ZIEMIA_Y - 206 + Math.sin(n.a) * 34;
          const x = lerp(x0, x0 + n.dx, u);
          const y = lerp(y0, ZIEMIA_Y - 8, u) - Math.sin(u * Math.PI) * n.h;
          const kat = (Math.atan2(y0 - (ZIEMIA_Y - 206), x0 - 104) * 180) / Math.PI + 90;
          return (
            <g key={i} transform={`translate(${x} ${y}) rotate(${u > 0 ? 0 : kat})`}>
              <line x1={0} y1={0} x2={0} y2={-18} stroke={N.puch} strokeWidth={1.4} />
              {[-50, -25, 0, 25, 50].map((a) => (
                <line key={a} x1={0} y1={-18} x2={12 * Math.sin((a * Math.PI) / 180)} y2={-18 - 12 * Math.cos((a * Math.PI) / 180)} stroke={N.puch} strokeWidth={1.2} />
              ))}
              <ellipse cx={0} cy={2} rx={2} ry={4} fill={N.owoc} />
            </g>
          );
        })}
      </SvgPart>
      <SvgPart id="przystosowanie" anchor={[480, 214]}>
        <circle cx={480} cy={270} r={56} fill="rgba(10,10,20,0.6)" stroke={B.muted} strokeWidth={2} />
        <g transform="translate(480 296)">
          <ellipse cx={0} cy={6} rx={5} ry={12} fill={N.owoc} />
          <line x1={0} y1={-6} x2={0} y2={-40} stroke={N.puch} strokeWidth={2} />
          {[-70, -45, -20, 0, 20, 45, 70].map((a) => (
            <line key={a} x1={0} y1={-40} x2={26 * Math.sin((a * Math.PI) / 180)} y2={-40 - 26 * Math.cos((a * Math.PI) / 180)} stroke={N.puch} strokeWidth={1.6} />
          ))}
        </g>
        <Napis x={480} y={352} anchor="middle" size={21}>
          puch – aparat lotny
        </Napis>
      </SvgPart>
      <SvgPart id="droga" anchor={[330, 330]}>
        {[0, 1, 2].map((i) => (
          <path key={i} d={`M ${180 + i * 30} ${250 + i * 40} q 40 -14 80 0 t 80 0`} fill="none" stroke={B.muted} strokeWidth={2} strokeOpacity={0.5} strokeLinecap="round" />
        ))}
        <rect x={170} y={230} width={200} height={120} fill="transparent" />
      </SvgPart>
    </>
  );
}

function Jarzebina({ t }: { t: number }) {
  // ptak: 0–1,2 s siedzi i zjada, 1,2–4 s leci w prawo, 4–5 s nasiono spada na ziemię
  const lot = clamp((t - 1.2) / 2.8, 0, 1);
  const px = lerp(150, 520, lot);
  const py = lerp(210, 150, Math.sin(lot * Math.PI) * 0.6 + lot * 0.4);
  const spad = clamp((t - 3.6) / 1.2, 0, 1);
  const zjedzony = t > 0.8;
  return (
    <>
      <SvgPart id="roslina" anchor={[60, 160]}>
        <path d={`M 96 ${ZIEMIA_Y} L 100 220 L 116 220 L 120 ${ZIEMIA_Y} Z`} fill="#8a6a45" />
        {[
          [70, 190, 60],
          [140, 180, 64],
          [104, 140, 58],
        ].map(([x, y, r], i) => (
          <circle key={i} cx={x} cy={y} r={r} fill={N.lisc} fillOpacity={0.75} />
        ))}
        {[
          [80, 230],
          [150, 222],
          [118, 176],
        ].map(([x, y], i) =>
          [0, 1, 2, 3, 4].map((j) => (i === 1 && j === 2 && zjedzony ? null : <circle key={`${i}${j}`} cx={x! + (j % 3) * 9 - 9} cy={y! + Math.floor(j / 3) * 9} r={5} fill={N.jarzebina} />)),
        )}
      </SvgPart>
      <SvgPart id="nasiona" anchor={[520, 380]}>
        {spad > 0 && <ellipse cx={500} cy={lerp(170, ZIEMIA_Y - 4, spad)} rx={4} ry={3} fill="#f0d9a0" />}
        {spad >= 1 && (
          <Napis x={470} y={ZIEMIA_Y + 36} anchor="middle" size={21}>
            nasiono daleko od drzewa
          </Napis>
        )}
        <rect x={460} y={150} width={80} height={330} fill="transparent" />
      </SvgPart>
      <SvgPart id="droga" anchor={[330, 120]}>
        <g transform={`translate(${t > 0 ? px : 150} ${t > 0 ? py : 210})`}>
          <ellipse cx={0} cy={0} rx={22} ry={13} fill={N.ptak} />
          <circle cx={18} cy={-8} r={9} fill={N.ptak} />
          <path d="M 26 -8 L 36 -5 L 26 -3 Z" fill={N.dziob} />
          <path d={lot > 0 && lot < 1 ? `M -4 -4 L -18 ${-26 + Math.sin(t * 18) * 10} L 8 -6 Z` : "M -10 -4 L -26 4 L 6 0 Z"} fill="#55504f" />
          <path d="M -20 0 L -34 6 L -20 6 Z" fill={N.ptak} />
        </g>
        <rect x={140} y={110} width={420} height={140} fill="transparent" />
      </SvgPart>
      <SvgPart id="przystosowanie" anchor={[330, 300]}>
        <circle cx={330} cy={356} r={48} fill="rgba(10,10,20,0.6)" stroke={B.muted} strokeWidth={2} />
        <circle cx={330} cy={356} r={18} fill="#8a6a45" />
        {Array.from({ length: 16 }, (_, i) => {
          const a = (i / 16) * Math.PI * 2;
          const x = 330 + Math.cos(a) * 18;
          const y = 356 + Math.sin(a) * 18;
          return <path key={i} d={`M ${x} ${y} l ${Math.cos(a) * 14} ${Math.sin(a) * 14} q ${Math.cos(a + 1.6) * 5} ${Math.sin(a + 1.6) * 5} ${Math.cos(a + 2.6) * 4} ${Math.sin(a + 2.6) * 4}`} fill="none" stroke="#c9a77e" strokeWidth={1.8} />;
        })}
        <Napis x={330} y={430} anchor="middle" size={21}>
          rzep – owoc z haczykami
        </Napis>
      </SvgPart>
    </>
  );
}

function Olcha({ t }: { t: number }) {
  const rnd = seeded(9);
  const owoce = Array.from({ length: 8 }, () => ({ x: 90 + rnd() * 70, d: rnd() * 1.2, v: 0.8 + rnd() * 0.4 }));
  const WODA_Y = 430;
  return (
    <>
      <rect x={0} y={WODA_Y} width={600} height={170} fill={N.woda} fillOpacity={0.16} pointerEvents="none" />
      <SvgPart id="droga" anchor={[360, 560]}>
        {[0, 1, 2].map((i) => (
          <path key={i} d={`M ${180 + i * 40} ${WODA_Y + 40 + i * 34} q 30 -10 60 0 t 60 0 t 60 0`} fill="none" stroke={N.woda} strokeWidth={2.4} strokeOpacity={0.6} strokeLinecap="round" />
        ))}
        <path d={`M 420 ${WODA_Y + 120} L 520 ${WODA_Y + 120}`} stroke={N.woda} strokeWidth={4} />
        <path d={`M 520 ${WODA_Y + 120} l -14 -8 l 0 16 Z`} fill={N.woda} />
        <rect x={170} y={WODA_Y + 20} width={380} height={130} fill="transparent" />
      </SvgPart>
      <SvgPart id="roslina" anchor={[50, 160]}>
        <path d={`M 112 ${WODA_Y} L 116 220 L 132 220 L 136 ${WODA_Y} Z`} fill="#4c4038" />
        {[
          [90, 200, 58],
          [160, 196, 60],
          [124, 150, 56],
        ].map(([x, y, r], i) => (
          <circle key={i} cx={x} cy={y} r={r} fill={N.lisc} fillOpacity={0.7} />
        ))}
      </SvgPart>
      <SvgPart id="nasiona" anchor={[300, 400]}>
        {owoce.map((o, i) => {
          const spad = clamp((t - o.d) / 1.2, 0, 1);
          const plyn = clamp((t - o.d - 1.2) / 2.6, 0, 1) * o.v;
          if (spad <= 0) return <circle key={i} cx={o.x} cy={240 + (i % 3) * 14} r={4} fill="#7a5a3a" />;
          const x = o.x + plyn * 360;
          const y = lerp(240 + (i % 3) * 14, WODA_Y + 6 + (i % 4) * 10, spad) + (plyn > 0 ? Math.sin(plyn * 12 + i) * 3 : 0);
          return <circle key={i} cx={x} cy={y} r={4} fill="#7a5a3a" />;
        })}
        <rect x={80} y={220} width={480} height={240} fill="transparent" />
      </SvgPart>
      <SvgPart id="przystosowanie" anchor={[500, 200]}>
        <circle cx={480} cy={250} r={56} fill="rgba(10,10,20,0.6)" stroke={B.muted} strokeWidth={2} />
        <ellipse cx={480} cy={250} rx={16} ry={12} fill="#7a5a3a" />
        <ellipse cx={480} cy={250} rx={24} ry={18} fill="none" stroke="#d8c08a" strokeWidth={4} strokeOpacity={0.7} />
        <Napis x={480} y={332} anchor="middle" size={21}>
          lekki owoc z powietrzem
        </Napis>
      </SvgPart>
    </>
  );
}

function Niecierpek({ t }: { t: number }) {
  const rnd = seeded(13);
  const strzal = clamp((t - 0.8) / 2.6, 0, 1);
  const pekniete = t > 0.8;
  const nasiona = Array.from({ length: 6 }, (_, i) => ({ vx: 60 + rnd() * 320, h: 60 + rnd() * 120, s: i }));
  const ox = 160;
  const oy = 300;
  return (
    <>
      <SvgPart id="roslina" anchor={[90, 360]}>
        <path d={`M 140 ${ZIEMIA_Y} C 136 420, 150 360, 150 300`} fill="none" stroke={N.lodyga} strokeWidth={5} />
        {[
          [126, 400, -30],
          [160, 360, 30],
          [130, 330, -20],
        ].map(([x, y, r], i) => (
          <ellipse key={i} cx={x} cy={y} rx={26} ry={11} transform={`rotate(${r} ${x} ${y})`} fill={N.lisc} />
        ))}
        <path d="M 150 300 L 160 296" stroke={N.lodyga} strokeWidth={2} />
      </SvgPart>
      <SvgPart id="przystosowanie" anchor={[200, 250]}>
        {pekniete ? (
          [0, 1, 2, 3, 4].map((i) => <path key={i} d={`M ${ox} ${oy} q ${-16 + i * 8} -20 ${-6 + i * 3} -36`} fill="none" stroke="#8fbf6a" strokeWidth={4} strokeLinecap="round" />)
        ) : (
          <ellipse cx={ox + 20} cy={oy} rx={26} ry={6} fill="#8fbf6a" />
        )}
      </SvgPart>
      <SvgPart id="nasiona" anchor={[420, 420]}>
        {nasiona.map((n, i) => {
          if (!pekniete) return <circle key={i} cx={ox + 6 + i * 6} cy={oy} r={2.6} fill="#5a3d24" />;
          const x = ox + n.vx * strzal;
          const y = oy - n.h * 4 * strzal * (1 - strzal) + (ZIEMIA_Y - 4 - oy) * strzal * strzal;
          return <circle key={i} cx={x} cy={Math.min(ZIEMIA_Y - 4, y)} r={4} fill="#5a3d24" />;
        })}
        <rect x={180} y={200} width={360} height={280} fill="transparent" />
      </SvgPart>
      <SvgPart id="droga" anchor={[360, 520]}>
        <line x1={ox} y1={ZIEMIA_Y + 24} x2={ox + 380} y2={ZIEMIA_Y + 24} stroke={B.muted} strokeWidth={2} />
        {[0, 1, 2].map((i) => (
          <line key={i} x1={ox + i * 190} y1={ZIEMIA_Y + 16} x2={ox + i * 190} y2={ZIEMIA_Y + 32} stroke={B.muted} strokeWidth={2} />
        ))}
        {["0", "1 m", "2 m"].map((s, i) => (
          <Napis key={s} x={ox + i * 190} y={ZIEMIA_Y + 58} anchor="middle" size={21}>
            {s}
          </Napis>
        ))}
      </SvgPart>
    </>
  );
}

function Rozsiewanie() {
  const scene = useScene();
  const sposobRaw = useSceneValue<string>("sposob", "wiatr");
  const sposob = sposobRaw in OPISY ? sposobRaw : "wiatr";
  const koniec = !!useSceneValue("koniec", false);
  const play = usePlay(`roz-${sposob}-${scene.step}-${koniec}`, 5, scene.motion > 0);
  const t = koniec ? 5 : play.t;
  const o = OPISY[sposob]!;
  return (
    <SvgStage viewBox="0 0 600 600" role="img" aria-label={`${o.tytul}: ${o.jak}, ${o.przyklady}.`}>
      <rect x={8} y={8} width={584} height={96} rx={14} fill={B.panel} stroke={B.line} pointerEvents="none" />
      <Napis x={24} y={46} color={B.accent} size={26} weight={700}>
        {o.tytul}
      </Napis>
      <Napis x={24} y={80} size={21}>
        {o.jak}
      </Napis>
      {sposob !== "woda" && <line x1={0} y1={ZIEMIA_Y} x2={600} y2={ZIEMIA_Y} stroke={N.ziemia} strokeWidth={3} pointerEvents="none" />}
      {sposob === "wiatr" && <Mniszek t={t} />}
      {sposob === "zwierzeta" && <Jarzebina t={t} />}
      {sposob === "woda" && <Olcha t={t} />}
      {sposob === "samorzutnie" && <Niecierpek t={t} />}
      <Napis x={24} y={584} size={21}>
        {o.przyklady}
      </Napis>
      <Guzik x={404} y={530} w={180} h={56} label={napisGuzika(play.faza, "Puść nasiona", "Jeszcze raz")} onClick={play.toggle} fs={21} />
    </SvgStage>
  );
}

/* ───────────── doświadczenie ───────────── */

type Szalka = { id: string; litera: string; woda: boolean; temp: number; swiatlo: boolean; opis: string };
const SZALKI: Szalka[] = [
  { id: "szalka-a", litera: "A", woda: true, temp: 22, swiatlo: true, opis: "woda, 22 °C, światło" },
  { id: "szalka-b", litera: "B", woda: false, temp: 22, swiatlo: true, opis: "sucho, 22 °C, światło" },
  { id: "szalka-c", litera: "C", woda: true, temp: 22, swiatlo: false, opis: "woda, 22 °C, ciemno" },
  { id: "szalka-d", litera: "D", woda: true, temp: 4, swiatlo: false, opis: "woda, 4 °C, ciemno" },
];
const PARY: Record<string, { kontrolna: string; badawcza: string }> = {
  woda: { kontrolna: "A", badawcza: "B" },
  swiatlo: { kontrolna: "A", badawcza: "C" },
  temperatura: { kontrolna: "C", badawcza: "D" },
};

const KORZEN = [0, 0, 8, 20, 30, 38, 44, 48];
const LODYGA = [0, 0, 0, 0, 10, 20, 30, 36];
const LISCIE = [0, 0, 0, 0, 0, 0.5, 0.8, 1];

function Siewka({ x, y, rot, dzien, s }: { x: number; y: number; rot: number; dzien: number; s: Szalka }) {
  const kielkuje = s.woda && s.temp >= 15;
  const pecznieje = s.woda && dzien >= 1;
  const skala = pecznieje ? 1.22 : 1;
  const korzen = kielkuje ? KORZEN[dzien]! : 0;
  const lodyga = kielkuje ? LODYGA[dzien]! * (s.swiatlo ? 1 : dzien >= 5 ? 1.4 : 1) : 0;
  const liscie = kielkuje ? LISCIE[dzien]! * (s.swiatlo ? 1 : 0.55) : 0;
  const kolor = s.swiatlo ? N.lodyga : N.blady;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot})`}>
      {korzen > 0 && (
        <g>
          <path d={`M 0 6 C 2 ${6 + korzen * 0.4}, -4 ${6 + korzen * 0.7}, 2 ${6 + korzen}`} fill="none" stroke={N.korzen} strokeWidth={3.2} strokeLinecap="round" />
          {korzen > 24 &&
            [0.45, 0.6, 0.75, 0.9].map((f, i) => (
              <line key={i} x1={0} y1={6 + korzen * f} x2={(i % 2 ? 6 : -6)} y2={6 + korzen * f + 3} stroke={N.korzen} strokeWidth={1} />
            ))}
        </g>
      )}
      {lodyga > 0 && <path d={`M 0 -4 C 2 ${-4 - lodyga * 0.5}, -6 ${-4 - lodyga * 0.8}, -2 ${-4 - lodyga}`} fill="none" stroke={kolor} strokeWidth={3.4} strokeLinecap="round" />}
      {liscie > 0 &&
        [-1, 1].map((k) => (
          <ellipse key={k} cx={-2 + k * 8 * liscie} cy={-6 - lodyga} rx={9 * liscie} ry={5 * liscie} transform={`rotate(${k * 30} ${-2 + k * 8 * liscie} ${-6 - lodyga})`} fill={kolor} />
        ))}
      <ellipse cx={0} cy={0} rx={13 * skala} ry={8.5 * skala} fill={N.fasola} stroke="#5a2a1c" strokeWidth={1.2} />
      <ellipse cx={3} cy={-2} rx={3} ry={1.6} fill="#e8d8c0" opacity={0.8} />
    </g>
  );
}

function Doswiadczenie() {
  const scene = useScene();
  const dzienRaw = Number(useSceneValue("dzien", 0));
  const dzien = clamp(Math.round(Number.isFinite(dzienRaw) ? dzienRaw : 0), 0, 7);
  const czynnikRaw = useSceneValue<string>("czynnik", "wszystko");
  const para = PARY[czynnikRaw] ?? null;
  const ruch = scene.motion > 0;
  const [gra, setGra] = useState<{ krok: number; on: boolean }>({ krok: scene.step, on: false });
  if (gra.krok !== scene.step) setGra({ krok: scene.step, on: false });
  const gramy = gra.krok === scene.step && gra.on;

  // odtwarzanie: interwał zależy tylko od „gramy” – bieżącą wartość i setValue czytamy z refów
  const biezaca = useRef(dzien);
  biezaca.current = dzien;
  const ustaw = useRef(scene.setValue);
  ustaw.current = scene.setValue;
  useEffect(() => {
    if (!gramy) return;
    const id = window.setInterval(() => {
      const v = biezaca.current;
      if (v >= 7) {
        setGra((g) => ({ ...g, on: false }));
        return;
      }
      ustaw.current("dzien", v + 1);
    }, 700);
    return () => window.clearInterval(id);
  }, [gramy]);

  const przycisk = () => {
    if (gramy) return setGra({ krok: scene.step, on: false });
    if (!ruch) {
      scene.setValue("dzien", 7);
      return;
    }
    if (dzien >= 7) scene.setValue("dzien", 0);
    setGra({ krok: scene.step, on: true });
  };
  const napis = gramy ? "Pauza" : dzien >= 7 ? "Od nowa" : "Kolejne dni";

  const pozycje = [
    { dx: -36, dy: -8, rot: 30 },
    { dx: 36, dy: -18, rot: -30 },
    { dx: 0, dy: 40, rot: 90 },
  ];
  return (
    <SvgStage viewBox="0 0 600 600" role="img" aria-label={`Dzień ${dzien}. Kiełkowanie fasoli w czterech szalkach.`}>
      <SvgPart id="licznik" anchor={[30, 34]}>
        <Napis x={24} y={46} color={B.text} size={30} weight={700}>
          {`Dzień ${dzien}`}
        </Napis>
        <rect x={10} y={10} width={200} height={50} fill="transparent" />
      </SvgPart>
      <Guzik x={404} y={6} w={186} h={54} label={napis} onClick={przycisk} fs={21} />
      {SZALKI.map((s, i) => {
        const px = 6 + (i % 2) * 297;
        const py = 70 + Math.floor(i / 2) * 266;
        const cx = px + 144;
        const cy = py + 124;
        const wPorownaniu = para ? para.kontrolna === s.litera || para.badawcza === s.litera : false;
        const przygas = para !== null && !wPorownaniu;
        const rola = para ? (para.kontrolna === s.litera ? "kontrolna" : para.badawcza === s.litera ? "badawcza" : "") : "";
        return (
          <SvgPart key={s.id} id={s.id} anchor={[px + 24, py + 24]}>
            <g opacity={przygas ? 0.3 : 1}>
              <rect x={px} y={py} width={291} height={260} rx={16} fill={s.swiatlo ? B.panel : "rgba(0,0,0,0.35)"} stroke={wPorownaniu ? B.accent : B.line} strokeWidth={wPorownaniu ? 3 : 1} />
              <circle cx={cx} cy={cy} r={84} fill={s.woda ? "#cfe3ea" : N.wata} fillOpacity={s.woda ? 0.75 : 0.85} stroke="#9fb6c0" strokeWidth={3} />
              {pozycje.map((p, j) => (
                <Siewka key={j} x={cx + p.dx} y={cy + p.dy} rot={p.rot} dzien={dzien} s={s} />
              ))}
              <Napis x={px + 18} y={py + 34} color={B.text} size={28} weight={700}>
                {s.litera}
              </Napis>
              {s.swiatlo ? (
                <g transform={`translate(${px + 262} ${py + 26})`}>
                  <circle r={9} fill={B.sun} />
                  {Array.from({ length: 8 }, (_, k) => {
                    const a = (k / 8) * Math.PI * 2;
                    return <line key={k} x1={Math.cos(a) * 12} y1={Math.sin(a) * 12} x2={Math.cos(a) * 17} y2={Math.sin(a) * 17} stroke={B.sun} strokeWidth={2} />;
                  })}
                </g>
              ) : (
                <path transform={`translate(${px + 262} ${py + 26})`} d="M 4 -12 A 12 12 0 1 0 8 10 A 9 9 0 1 1 4 -12 Z" fill={B.muted} />
              )}
              {s.temp < 10 && (
                <g transform={`translate(${px + 232} ${py + 26})`} stroke={B.cyan} strokeWidth={2.4} strokeLinecap="round">
                  {[0, 60, 120].map((a) => (
                    <line key={a} x1={-11 * Math.cos((a * Math.PI) / 180)} y1={-11 * Math.sin((a * Math.PI) / 180)} x2={11 * Math.cos((a * Math.PI) / 180)} y2={11 * Math.sin((a * Math.PI) / 180)} />
                  ))}
                </g>
              )}
              <Napis x={cx} y={py + 248} anchor="middle" size={22}>
                {s.opis}
              </Napis>
            </g>
            {rola && (
              <g pointerEvents="none">
                <rect x={px + 50} y={py + 6} width={136} height={30} rx={15} fill={B.accent} fillOpacity={0.16} stroke={B.accent} strokeWidth={1.5} />
                <Napis x={px + 118} y={py + 28} anchor="middle" color={B.accent} size={21} weight={700}>
                  {rola}
                </Napis>
              </g>
            )}
          </SvgPart>
        );
      })}
    </SvgStage>
  );
}

export default function NasionaPodrozIKielkowanie() {
  const widok = useSceneValue<string>("widok", "rozsiewanie");
  if (widok === "doswiadczenie") return <Doswiadczenie />;
  return <Rozsiewanie />;
}
