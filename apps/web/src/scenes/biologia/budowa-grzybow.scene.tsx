// zespół: b5
/**
 * Budowa grzybów (2D, SVG) – cztery widoki jednej sceny (`widok`), każdy uczy jednej rzeczy:
 *
 *  "kapeluszowy" – grzyb kapeluszowy w przekroju gleby: nad ziemią owocnik (kapelusz z blaszkami od spodu i trzon),
 *                  w ziemi grzybnia z cienkich strzępek; w kółku „pod mikroskopem” strzępki z poprzecznymi ściankami
 *                  i jądrami. Przycisk w scenie „Wysyp zarodniki” (ok. 4 s: start / pauza / dalej / od nowa) – z blaszek
 *                  opadają zarodniki. Przełącznik `mikoryza` dorysowuje korzenie drzewa oplecione strzępkami
 *                  i strzałki wymiany: woda i sole mineralne → drzewo (błękit), cukry → grzyb (słońce).
 *  "plesn"       – kromka chleba z koloniami pleśni; w kółku powiększenie: strzępki wrastające w chleb i strzępki
 *                  wzniesione z kulistymi zarodniami pełnymi zarodników (jak u pleśniaka).
 *  "drozdze"     – komórki drożdży: ściana, jądro, wakuola; przycisk „Pączkowanie” (ok. 6 s) pokazuje, jak z komórki
 *                  wyrasta pączek, jądro dzieli się, a pączek odrywa się jako nowa komórka.
 *  "porost"      – porost listkowaty na korze drzewa i jego przekrój: strzępki grzyba (szare nitki), między nimi
 *                  zielone komórki glonu, chwytniki przyczepione do kory; strzałki: glon daje cukry,
 *                  grzyb – wodę z solami mineralnymi i schronienie.
 * Kolory: grzyb beżowy, strzępki jasnoszare, glon zielony, woda błękitna, cukry żółte. Proporcje umowne (kółka
 * „pod mikroskopem” są powiększone setki razy).
 *
 * Elementy (id → YAML `parts`):
 *   kapeluszowy: "kapelusz", "blaszki", "trzon", "grzybnia", "strzepki", "zarodniki", "korzenie", "wymiana";
 *   plesn: "kolonia", "strzepki", "zarodnie";
 *   drozdze: "sciana", "jadro", "wakuola", "paczek";
 *   porost: "plecha", "strzepki", "glony", "chwytniki", "wymiana".
 * Stan (`params` / `state` / `controls`):
 *   widok    ("kapeluszowy") – "kapeluszowy" | "plesn" | "drozdze" | "porost",
 *   mikoryza (false)         – widok „kapeluszowy”: korzenie drzewa i wymiana substancji,
 *   koniec   (false)         – stan końcowy animacji (zarodniki leżą / pączek oddzielony) bez odtwarzania.
 */
import { SvgPart, SvgStage, seeded, useScene, useSceneValue } from "../kit";
import { B, clamp, lerp } from "./svg-wspolne";
import { Guzik, Napis, napisGuzika, usePlay } from "./kosc-laboratorium-wspolne";

const G = {
  kapelusz: "#a8764a",
  kapeluszJasny: "#c99a6a",
  blaszki: "#e9dcc4",
  trzon: "#ece2cc",
  strzepka: "#e6e1d6",
  ziemia: "#4a3b2e",
  ziemiaLinia: "#6a5540",
  zarodnik: "#d8a657",
  korzen: "#9a7a52",
  woda: B.cyan,
  cukier: B.sun,
  glon: "#5fae62",
  chleb: "#c9a06a",
  skorka: "#8a6238",
  plesn: "#7fa08a",
  jadro: "#9d8cf5",
  kora: "#6f5a46",
  porost: "#c9b25a",
} as const;

function Strzalka({ x1, y1, x2, y2, kolor }: { x1: number; y1: number; x2: number; y2: number; kolor: string }) {
  const a = Math.atan2(y2 - y1, x2 - x1);
  const h = 12;
  return (
    <g pointerEvents="none">
      <line x1={x1} y1={y1} x2={x2 - Math.cos(a) * h * 0.8} y2={y2 - Math.sin(a) * h * 0.8} stroke={kolor} strokeWidth={4} strokeLinecap="round" />
      <path
        d={`M ${x2} ${y2} L ${x2 - Math.cos(a - 0.45) * h} ${y2 - Math.sin(a - 0.45) * h} L ${x2 - Math.cos(a + 0.45) * h} ${y2 - Math.sin(a + 0.45) * h} Z`}
        fill={kolor}
      />
    </g>
  );
}

/** Strzępki pod mikroskopem: rurki z poprzecznymi ściankami i jądrami. */
function StrzepkiZbliska({ cx, cy, r }: { cx: number; cy: number; r: number }) {
  const rurki = [
    { y: cy - r * 0.38, rot: -8 },
    { y: cy + r * 0.05, rot: 6 },
    { y: cy + r * 0.45, rot: -4 },
  ];
  return (
    <g>
      <circle cx={cx} cy={cy} r={r} fill="rgba(10,10,20,0.6)" stroke={B.muted} strokeWidth={2} />
      <clipPath id="b5-grzyb-lupa">
        <circle cx={cx} cy={cy} r={r - 2} />
      </clipPath>
      <g clipPath="url(#b5-grzyb-lupa)">
        {rurki.map((t, i) => (
          <g key={i} transform={`rotate(${t.rot} ${cx} ${t.y})`}>
            <rect x={cx - r - 10} y={t.y - 13} width={2 * r + 20} height={26} rx={13} fill={G.strzepka} fillOpacity={0.25} stroke={G.strzepka} strokeWidth={3} />
            {[-2, -1, 0, 1, 2].map((j) => (
              <line key={j} x1={cx + j * 44 + (i % 2) * 18} y1={t.y - 12} x2={cx + j * 44 + (i % 2) * 18} y2={t.y + 12} stroke={G.strzepka} strokeWidth={3} />
            ))}
            {[-2, -1, 0, 1].map((j) => (
              <circle key={j} cx={cx + j * 44 + 22 + (i % 2) * 18} cy={t.y} r={5} fill={G.jadro} />
            ))}
          </g>
        ))}
      </g>
    </g>
  );
}

/* ───────────── grzyb kapeluszowy ───────────── */

function Kapeluszowy() {
  const scene = useScene();
  const mikoryza = !!useSceneValue("mikoryza", false);
  const koniec = !!useSceneValue("koniec", false);
  const play = usePlay(`zar-${scene.step}-${koniec}`, 4, scene.motion > 0);
  const t = koniec ? 4 : play.t;
  const Z = 330;
  const cx = 210;
  const zarodniki = (() => {
    const rnd = seeded(7);
    return Array.from({ length: 36 }, () => ({ x: cx - 90 + rnd() * 180, d: rnd() * 1.6, dx: (rnd() - 0.3) * 120, v: 0.7 + rnd() * 0.5 }));
  })();
  const pokaz = t > 0 || koniec;
  return (
    <SvgStage viewBox="0 0 600 600" role="img" aria-label="Grzyb kapeluszowy: owocnik nad ziemią i grzybnia ze strzępek w ziemi.">
      <rect x={0} y={Z} width={600} height={270} fill={G.ziemia} fillOpacity={0.45} pointerEvents="none" />
      <line x1={0} y1={Z} x2={600} y2={Z} stroke={G.ziemiaLinia} strokeWidth={3} pointerEvents="none" />
      <SvgPart id="grzybnia" anchor={[96, 420]}>
        {[
          `M ${cx} ${Z + 6} C ${cx - 40} ${Z + 40}, ${cx - 110} ${Z + 30}, 40 ${Z + 70}`,
          `M ${cx} ${Z + 6} C ${cx - 20} ${Z + 70}, ${cx - 80} ${Z + 110}, 90 ${Z + 190}`,
          `M ${cx} ${Z + 6} C ${cx + 10} ${Z + 80}, ${cx - 10} ${Z + 140}, ${cx + 20} ${Z + 230}`,
          `M ${cx} ${Z + 6} C ${cx + 50} ${Z + 40}, ${cx + 120} ${Z + 40}, ${cx + 200} ${Z + 60}`,
          `M ${cx} ${Z + 6} C ${cx + 40} ${Z + 90}, ${cx + 120} ${Z + 120}, ${cx + 230} ${Z + 160}`,
          `M 120 ${Z + 50} C 100 ${Z + 90}, 60 ${Z + 110}, 30 ${Z + 150}`,
          `M ${cx + 120} ${Z + 48} C ${cx + 150} ${Z + 90}, ${cx + 140} ${Z + 140}, ${cx + 170} ${Z + 200}`,
          `M ${cx - 60} ${Z + 120} C ${cx - 40} ${Z + 160}, ${cx - 70} ${Z + 200}, ${cx - 40} ${Z + 250}`,
        ].map((d, i) => (
          <path key={i} d={d} fill="none" stroke={G.strzepka} strokeWidth={2.4} strokeOpacity={0.85} strokeLinecap="round" />
        ))}
        <rect x={20} y={Z + 10} width={420} height={240} fill="transparent" />
      </SvgPart>
      <SvgPart id="trzon" anchor={[cx + 44, Z - 50]}>
        <path d={`M ${cx - 22} ${Z} C ${cx - 26} ${Z - 50}, ${cx - 20} ${Z - 100}, ${cx - 16} ${Z - 130} L ${cx + 16} ${Z - 130} C ${cx + 20} ${Z - 100}, ${cx + 26} ${Z - 50}, ${cx + 22} ${Z} Z`} fill={G.trzon} fillOpacity={0.9} />
      </SvgPart>
      <SvgPart id="blaszki" anchor={[cx - 110, Z - 120]}>
        <path d={`M ${cx - 110} ${Z - 140} Q ${cx} ${Z - 112} ${cx + 110} ${Z - 140} L ${cx + 100} ${Z - 150} L ${cx - 100} ${Z - 150} Z`} fill={G.blaszki} fillOpacity={0.9} />
        {Array.from({ length: 19 }, (_, i) => {
          const x = cx - 100 + i * (200 / 18);
          return <line key={i} x1={x} y1={Z - 150} x2={lerp(x, cx, 0.12)} y2={Z - 128 - Math.abs(x - cx) * 0.1} stroke="#b8a888" strokeWidth={1.6} />;
        })}
      </SvgPart>
      <SvgPart id="kapelusz" anchor={[cx, Z - 236]}>
        <path d={`M ${cx - 118} ${Z - 146} C ${cx - 110} ${Z - 240}, ${cx + 110} ${Z - 240}, ${cx + 118} ${Z - 146} C ${cx + 60} ${Z - 156}, ${cx - 60} ${Z - 156}, ${cx - 118} ${Z - 146} Z`} fill={G.kapelusz} />
        <path d={`M ${cx - 70} ${Z - 200} C ${cx - 40} ${Z - 222}, ${cx + 10} ${Z - 226}, ${cx + 40} ${Z - 214}`} fill="none" stroke={G.kapeluszJasny} strokeWidth={6} strokeLinecap="round" strokeOpacity={0.6} />
      </SvgPart>
      <SvgPart id="zarodniki" anchor={[cx + 140, Z - 100]}>
        {pokaz &&
          zarodniki.map((z, i) => {
            const u = clamp((t - z.d) / 2.2, 0, 1);
            if (u <= 0) return null;
            const y = lerp(Z - 140, Z - 4, Math.min(1, u * z.v + 0.05));
            return <circle key={i} cx={z.x + z.dx * u} cy={y} r={3.2} fill={G.zarodnik} />;
          })}
        <rect x={cx - 120} y={Z - 140} width={330} height={140} fill="transparent" />
      </SvgPart>
      {!mikoryza && (
        <SvgPart id="strzepki" anchor={[460, 356]}>
          <line x1={cx + 140} y1={Z + 70} x2={470 - 70} y2={460 - 20} stroke={B.line} strokeWidth={2} strokeDasharray="6 5" />
          <StrzepkiZbliska cx={470} cy={456} r={96} />
        </SvgPart>
      )}
      {mikoryza && (
        <>
          <SvgPart id="korzenie" anchor={[560, 380]}>
            <path d={`M 478 ${Z} L 482 110 L 534 110 L 538 ${Z} Z`} fill={G.korzen} fillOpacity={0.85} />
            {[
              `M 480 ${Z} C 470 ${Z + 50}, 430 ${Z + 80}, 380 ${Z + 110}`,
              `M 500 ${Z} C 500 ${Z + 70}, 470 ${Z + 140}, 430 ${Z + 210}`,
              `M 530 ${Z} C 540 ${Z + 60}, 570 ${Z + 120}, 590 ${Z + 150}`,
            ].map((d, i) => (
              <g key={i}>
                <path d={d} fill="none" stroke={G.korzen} strokeWidth={9} strokeLinecap="round" />
                <path d={d} fill="none" stroke={G.strzepka} strokeWidth={13} strokeOpacity={0.35} strokeDasharray="3 5" strokeLinecap="round" />
              </g>
            ))}
            <Napis x={508} y={100} anchor="middle" size={22}>
              drzewo
            </Napis>
          </SvgPart>
          <SvgPart id="wymiana" anchor={[330, 560]}>
            <Strzalka x1={300} y1={Z + 150} x2={410} y2={Z + 116} kolor={G.woda} />
            <Strzalka x1={420} y1={Z + 140} x2={310} y2={Z + 176} kolor={G.cukier} />
            <rect x={140} y={Z + 198} width={320} height={64} rx={10} fill="rgba(12,12,20,0.78)" />
            <Napis x={300} y={Z + 222} color={G.woda} size={21} anchor="middle">
              woda i sole mineralne → drzewo
            </Napis>
            <Napis x={300} y={Z + 250} color={G.cukier} size={21} anchor="middle">
              cukry → grzyb
            </Napis>
            <rect x={280} y={Z + 100} width={160} height={90} fill="transparent" />
          </SvgPart>
        </>
      )}
      <Guzik x={404} y={20} w={180} h={58} label={napisGuzika(play.faza, "Wysyp zarodniki", "Jeszcze raz")} onClick={play.toggle} fs={21} />
    </SvgStage>
  );
}

/* ───────────── pleśń ───────────── */

function Plesn() {
  const rnd = seeded(11);
  const kolonie = [
    { x: 110, y: 190, r: 34 },
    { x: 180, y: 300, r: 46 },
    { x: 90, y: 380, r: 26 },
  ];
  const zarodnie = [
    { x: 380, y: 230 },
    { x: 440, y: 190 },
    { x: 500, y: 240 },
    { x: 540, y: 300 },
    { x: 420, y: 290 },
  ];
  return (
    <SvgStage viewBox="0 0 600 600" role="img" aria-label="Pleśń na chlebie: grzybnia ze strzępek i kuliste zarodnie z zarodnikami.">
      <path d="M 30 120 C 20 60, 150 40, 250 70 C 300 90, 300 140, 280 170 L 270 500 C 270 520, 260 530, 240 530 L 60 530 C 40 530, 30 520, 30 500 Z" fill={G.chleb} fillOpacity={0.85} stroke={G.skorka} strokeWidth={10} pointerEvents="none" />
      <SvgPart id="kolonia" anchor={[180, 236]}>
        {kolonie.map((k, i) => (
          <g key={i}>
            <circle cx={k.x} cy={k.y} r={k.r + 8} fill="#f2efe6" fillOpacity={0.55} />
            <circle cx={k.x} cy={k.y} r={k.r} fill={G.plesn} />
            {Array.from({ length: 14 }, (_, j) => {
              const a = rnd() * Math.PI * 2;
              const d = rnd() * k.r * 0.8;
              return <circle key={j} cx={k.x + Math.cos(a) * d} cy={k.y + Math.sin(a) * d} r={2.4} fill="#3e5a48" />;
            })}
          </g>
        ))}
      </SvgPart>
      <line x1={226} y1={300} x2={330} y2={330} stroke={B.line} strokeWidth={2} strokeDasharray="6 5" pointerEvents="none" />
      <circle cx={450} cy={320} r={150} fill="rgba(10,10,20,0.6)" stroke={B.muted} strokeWidth={2} pointerEvents="none" />
      <rect x={316} y={390} width={268} height={70} fill={G.chleb} fillOpacity={0.5} pointerEvents="none" />
      <SvgPart id="strzepki" anchor={[330, 420]}>
        {[
          "M 330 400 C 380 410, 420 395, 470 405 C 520 415, 550 400, 580 408",
          "M 360 404 C 370 420, 360 440, 380 456",
          "M 460 404 C 450 424, 470 440, 456 458",
          "M 530 408 C 540 424, 530 440, 548 452",
        ].map((d, i) => (
          <path key={i} d={d} fill="none" stroke={G.strzepka} strokeWidth={3} strokeLinecap="round" />
        ))}
        {zarodnie.map((z, i) => (
          <path key={i} d={`M ${z.x + (i % 2 ? 8 : -6)} 402 C ${z.x - 6} ${(402 + z.y) / 2}, ${z.x + 6} ${(402 + z.y) / 2}, ${z.x} ${z.y + 18}`} fill="none" stroke={G.strzepka} strokeWidth={3} strokeLinecap="round" />
        ))}
        <rect x={320} y={380} width={260} height={80} fill="transparent" />
      </SvgPart>
      <SvgPart id="zarodnie" anchor={[560, 210]}>
        {zarodnie.map((z, i) => (
          <g key={i}>
            <circle cx={z.x} cy={z.y} r={19} fill="#2c2a30" stroke={G.strzepka} strokeWidth={2} />
            {Array.from({ length: 7 }, (_, j) => {
              const a = (j / 7) * Math.PI * 2;
              return <circle key={j} cx={z.x + Math.cos(a) * 10} cy={z.y + Math.sin(a) * 10} r={3} fill={G.zarodnik} />;
            })}
          </g>
        ))}
      </SvgPart>
      <Napis x={160} y={570} anchor="middle" size={22}>
        kromka chleba
      </Napis>
      <Napis x={450} y={502} anchor="middle" size={22}>
        pod mikroskopem
      </Napis>
    </SvgStage>
  );
}

/* ───────────── drożdże ───────────── */

function sciana(x: number, y: number, rx: number, ry: number, rot = 0) {
  return <ellipse cx={x} cy={y} rx={rx} ry={ry} transform={`rotate(${rot} ${x} ${y})`} fill="#d9c39a" fillOpacity={0.45} stroke="#efe2c4" strokeWidth={7} />;
}

function Drozdze() {
  const scene = useScene();
  const koniec = !!useSceneValue("koniec", false);
  const play = usePlay(`dr-${scene.step}-${koniec}`, 6, scene.motion > 0);
  const t = koniec ? 6 : play.t;
  // 0–2 s pączek rośnie, 2–4 s część jądra przechodzi do pączka, 4,5–6 s pączek odsuwa się
  const wzrost = clamp(t / 2, 0, 1);
  const podzial = clamp((t - 2) / 2, 0, 1);
  const odsun = clamp((t - 4.5) / 1.5, 0, 1);
  const mx = 250;
  const my = 330;
  const pr = lerp(0, 62, wzrost);
  const px = mx + 96 + odsun * 70;
  const py = my - 96 - odsun * 50;
  const jx = mx + 30;
  const jy = my - 30;
  const opis = t <= 0 ? "komórka drożdży" : odsun > 0.9 ? "nowa komórka – pączek się oderwał" : podzial > 0 ? "jądro dzieli się, część trafia do pączka" : "wyrasta pączek";
  return (
    <SvgStage viewBox="0 0 600 600" role="img" aria-label="Komórka drożdży: ściana, jądro i wakuola; pączkowanie – z komórki wyrasta pączek i odrywa się jako nowa komórka.">
      <SvgPart id="paczek" anchor={[px + 50, py - 50]}>
        {pr > 2 && sciana(px, py, pr, pr * 0.86, -35)}
        {podzial >= 1 && <circle cx={px} cy={py} r={14} fill={G.jadro} />}
        <rect x={px - 70} y={py - 70} width={140} height={140} fill="transparent" />
      </SvgPart>
      <SvgPart id="sciana" anchor={[mx - 150, my + 40]}>
        {sciana(mx, my, 140, 118, -35)}
      </SvgPart>
      <SvgPart id="wakuola" anchor={[mx - 40, my + 120]}>
        <circle cx={mx - 40} cy={my + 40} r={46} fill="rgba(255,255,255,0.16)" stroke="rgba(255,255,255,0.35)" strokeWidth={2} />
      </SvgPart>
      <SvgPart id="jadro" anchor={[mx + 80, my + 30]}>
        <circle cx={jx} cy={jy} r={22} fill={G.jadro} />
        {podzial > 0 && podzial < 1 && <circle cx={lerp(jx, px, podzial)} cy={lerp(jy, py, podzial)} r={lerp(18, 14, podzial)} fill={G.jadro} />}
      </SvgPart>
      <Napis x={24} y={560} size={22}>
        {opis}
      </Napis>
      <Guzik x={404} y={20} w={180} h={58} label={napisGuzika(play.faza, "Pączkowanie", "Jeszcze raz")} onClick={play.toggle} fs={21} />
    </SvgStage>
  );
}

/* ───────────── porost ───────────── */

function Porost() {
  const rnd = seeded(5);
  const glony = Array.from({ length: 26 }, (_, i) => ({ x: 60 + (i % 13) * 40 + rnd() * 14, y: 382 + Math.floor(i / 13) * 26 + rnd() * 8 }));
  const nitki = Array.from({ length: 9 }, (_, i) => {
    const y = 350 + i * 22;
    return `M 40 ${y} C 160 ${y + (i % 2 ? 14 : -14)}, 300 ${y + (i % 3) * 8 - 8}, 420 ${y + (i % 2 ? -10 : 12)} S 540 ${y}, 560 ${y + 6}`;
  });
  return (
    <SvgStage viewBox="0 0 600 600" role="img" aria-label="Porost: grzyb i glon żyją razem. Przekrój plechy ze strzępkami grzyba i komórkami glonu.">
      <rect x={0} y={20} width={600} height={190} rx={14} fill={G.kora} fillOpacity={0.55} pointerEvents="none" />
      {[60, 150, 250, 380, 470, 560].map((x, i) => (
        <path key={i} d={`M ${x} 24 C ${x + 8} 80, ${x - 8} 140, ${x + 4} 206`} fill="none" stroke="#3e3226" strokeWidth={4} pointerEvents="none" />
      ))}
      <SvgPart id="plecha" anchor={[300, 50]}>
        {[
          [300, 120, 0],
          [250, 100, -40],
          [350, 98, 40],
          [240, 150, -120],
          [362, 152, 120],
          [300, 170, 180],
          [270, 76, -15],
          [330, 76, 15],
        ].map(([x, y, r], i) => (
          <ellipse key={i} cx={x} cy={y} rx={46} ry={26} transform={`rotate(${r} ${x} ${y})`} fill={G.porost} fillOpacity={0.9} stroke="#8a7a3a" strokeWidth={2} />
        ))}
        <Napis x={300} y={238} anchor="middle" size={21}>
          porost na korze drzewa
        </Napis>
      </SvgPart>
      <line x1={300} y1={170} x2={300} y2={300} stroke={B.line} strokeWidth={2} strokeDasharray="6 5" pointerEvents="none" />
      <rect x={20} y={300} width={560} height={230} rx={16} fill="rgba(10,10,20,0.55)" stroke={B.muted} strokeWidth={2} pointerEvents="none" />
      <SvgPart id="strzepki" anchor={[48, 332]}>
        {nitki.map((d, i) => (
          <path key={i} d={d} fill="none" stroke={G.strzepka} strokeWidth={3} strokeOpacity={0.75} />
        ))}
        <rect x={30} y={330} width={540} height={170} fill="transparent" />
      </SvgPart>
      <SvgPart id="glony" anchor={[552, 392]}>
        {glony.map((g, i) => (
          <circle key={i} cx={g.x} cy={g.y} r={9} fill={G.glon} stroke="#a9d596" strokeWidth={1.5} />
        ))}
      </SvgPart>
      <SvgPart id="chwytniki" anchor={[200, 548]}>
        {[100, 220, 360, 480].map((x, i) => (
          <path key={i} d={`M ${x} 520 C ${x - 6} 540, ${x + 6} 552, ${x} 572`} fill="none" stroke={G.strzepka} strokeWidth={4} strokeLinecap="round" />
        ))}
        <rect x={20} y={560} width={560} height={30} rx={6} fill={G.kora} fillOpacity={0.7} />
        <rect x={60} y={510} width={480} height={70} fill="transparent" />
      </SvgPart>
      <SvgPart id="wymiana" anchor={[580, 470]}>
        <Strzalka x1={330} y1={448} x2={330} y2={492} kolor={G.cukier} />
        <Strzalka x1={380} y1={492} x2={380} y2={448} kolor={G.woda} />
        <rect x={150} y={456} width={380} height={30} rx={8} fill="rgba(12,12,20,0.78)" />
        <Strzalka x1={330} y1={448} x2={330} y2={492} kolor={G.cukier} />
        <Strzalka x1={380} y1={492} x2={380} y2={448} kolor={G.woda} />
        <Napis x={322} y={478} anchor="end" color={G.cukier} size={21}>
          cukry dla grzyba
        </Napis>
        <Napis x={390} y={478} color={G.woda} size={21}>
          woda dla glonu
        </Napis>
        <rect x={300} y={440} width={120} height={60} fill="transparent" />
      </SvgPart>
    </SvgStage>
  );
}

export default function BudowaGrzybow() {
  const widok = useSceneValue<string>("widok", "kapeluszowy");
  if (widok === "plesn") return <Plesn />;
  if (widok === "drozdze") return <Drozdze />;
  if (widok === "porost") return <Porost />;
  return <Kapeluszowy />;
}
