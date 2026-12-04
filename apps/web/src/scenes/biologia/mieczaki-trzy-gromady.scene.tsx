/**
 * Mięczaki – trzy gromady, jeden plan budowy (2D, SVG). Przełącznik `zwierze` pokazuje ślimaka winniczka, małża
 * szczeżuję albo ośmiornicę „jak na prześwietleniu”. Te same części wspólnego planu budowy mają u wszystkich trzech
 * ten sam kolor: głowa – fiolet, noga – pomarańcz, worek trzewiowy – róż, płaszcz – zieleń, muszla – beż.
 * Legenda pod rysunkiem mówi, czego dane zwierzę nie ma (małż – głowy, ośmiornica – muszli) i czym stała się noga.
 *   ślimak    – z prawego boku: głowa z dwiema parami czułków (oczy na dłuższych), szeroka noga, spiralna muszla
 *               (prawoskrętna), w niej worek trzewiowy i płaszcz z płucem; przy otworze muszli kołnierz płaszcza
 *               z otworem oddechowym;
 *   małż      – lewa połówka muszli zdjęta: płaszcz wyściela muszlę i z tyłu tworzy dwa syfony, klinowata noga,
 *               worek trzewiowy, skrzela, dwa mięśnie zwieracze, otwór gębowy (głowy brak). Przycisk „Filtruj”:
 *               woda wpływa syfonem wpustowym (dolnym), przechodzi przez skrzela i wypływa syfonem wypustowym
 *               (górnym); drobiny pokarmu zostają na skrzelach i suną do otworu gębowego (licznik);
 *   głowonóg  – ośmiornica z boku: płaszcz (umięśniony worek) z workiem trzewiowym, skrzelami i gruczołem
 *               czernidłowym, głowa z okiem, noga przekształcona w 8 ramion z przyssawkami (końce zwinięte;
 *               przy odrzucie ramiona prostują się w wiązkę) i lejek. Chmura i woda rysowane na wierzchu. Przycisk
 *               „Odrzut”: płaszcz się rozluźnia i nabiera wody, kurczy się, woda tryska przez lejek w prawo,
 *               a zwierzę rusza w lewo; przy `czernidlo` zostaje za nim ciemna chmura.
 * Rysunki schematyczne, nie w skali; ruch i tempo umowne. Przy ograniczeniu ruchu – od razu stan końcowy.
 *
 * Elementy (id → YAML `parts`): "glowa", "noga", "worek-trzewiowy", "plaszcz", "muszla", "skrzela" (małż
 *   i głowonóg), "syfony" (małż). Wybranie „syfonów” albo „skrzeli” przy ślimaku samo przełącza rysunek na małża.
 * Stan (`controls` / `state` / `params`):
 *   zwierze   ("slimak") – "slimak" | "malz" | "glowonog",
 *   czernidlo (false)    – przy odrzucie zostaje chmura z gruczołu czernidłowego,
 *   podpisy   (true)     – podpisy na rysunku (syfony, lejek, ramiona…),
 *   koniec    (false)    – stan końcowy animacji bez odtwarzania (dla kroków przewodnika).
 * Rysunki są gęste – osadzaj z `markers: false`.
 *
 * zespół: B6a
 */
import type { ReactElement } from "react";
import { SvgPart, SvgStage, seeded, smooth, useScene, useSceneValue } from "../kit";
import { B, FONT, clamp, lerp } from "./svg-wspolne";
import { Guzik, napisGuzika, usePlay } from "./kosc-laboratorium-wspolne";
import { Txt, naLinii, type Pt } from "./plazince-i-nicienie-budowa-wspolne";
import { M, MZ_DROGI, MZ_F_SKRZELA, Malz, O_LEJEK_WLOT, O_LEJEK_WYLOT, O_SZCZELINA, Osmiornica, Slimak, mzDrogaPokarmu, wJamie } from "./mieczaki-trzy-gromady-wspolne";

type Zw = "slimak" | "malz" | "glowonog";
const ZW: Zw[] = ["slimak", "malz", "glowonog"];

/* ═══════════════════════════ małż: filtrowanie ═══════════════════════════ */

const T_MALZ = 8;
/** czas, w którym kropla wody pokonuje całą drogę przez małża; czas drogi pokarmu po skrzelach */
const MZ_PRZEPLYW = 4.2;
const MZ_PO_SKRZELACH = 2.4;
/** kropki w jednym strumieniu; co ile sekund startują; które z nich to drobiny pokarmu */
const MZ_KROPEK = 8;
const MZ_ODSTEP = 0.5;
const MZ_POKARM = [1, 4];
const mzStart = (i: number, k: number) => k * MZ_ODSTEP + i * 0.09;
const MZ_ILE_POKARMU = MZ_DROGI.length * MZ_POKARM.length;

/** ile drobin pokarmu dotarło do otworu gębowego do chwili t */
function mzZjedzone(t: number): number {
  let n = 0;
  MZ_DROGI.forEach((_, i) => MZ_POKARM.forEach((k) => (n += t >= mzStart(i, k) + MZ_F_SKRZELA[i]! * MZ_PRZEPLYW + MZ_PO_SKRZELACH ? 1 : 0)));
  return n;
}

function Filtrowanie({ t }: { t: number }): ReactElement {
  const out: ReactElement[] = [];
  MZ_DROGI.forEach((droga, i) => {
    for (let k = 0; k < MZ_KROPEK; k++) {
      const f = (t - mzStart(i, k)) / MZ_PRZEPLYW;
      if (f <= 0) continue;
      const pokarm = MZ_POKARM.includes(k);
      if (pokarm) {
        // drobina pokarmu: płynie z wodą do skrzeli, zostaje na nich i sunie do otworu gębowego
        const fs = MZ_F_SKRZELA[i]!;
        if (f < fs) {
          const p = naLinii(droga, f);
          out.push(<circle key={`${i}-${k}`} cx={p[0]} cy={p[1] + 5} r={4.4} fill={M.pokarm} stroke={M.ciemny} strokeWidth={1} />);
        } else {
          const g = (t - mzStart(i, k) - fs * MZ_PRZEPLYW) / MZ_PO_SKRZELACH;
          if (g < 1) {
            const p = naLinii(mzDrogaPokarmu(i), smooth(g));
            out.push(<circle key={`${i}-${k}`} cx={p[0]} cy={p[1]} r={4.4} fill={M.pokarm} stroke={M.ciemny} strokeWidth={1} />);
          }
        }
        continue;
      }
      if (f >= 1) continue;
      const p = naLinii(droga, f);
      out.push(<circle key={`${i}-${k}`} cx={p[0]} cy={p[1]} r={3.4} fill={M.woda} opacity={0.95} />);
    }
  });
  return <g pointerEvents="none">{out}</g>;
}

/* ═══════════════════════════ głowonóg: odrzut ═══════════════════════════ */

const T_ODRZUT = 4.6;
const O_KROPEK = 16;
const oSkurcz = (t: number) => (t < 1.6 ? lerp(1, 1.13, smooth(t / 1.6)) : t < 2.2 ? lerp(1.13, 0.9, smooth((t - 1.6) / 0.6)) : lerp(0.9, 1, smooth((t - 2.2) / 1.6)));
const oRamiona = (t: number) => smooth((t - 1.5) / 0.9);
/** przesunięcie zwierzęcia: rusza gwałtownie w chwili wyrzutu wody, potem zwalnia */
function oDx(t: number): number {
  const p = clamp((t - 1.7) / 2.7, 0, 1);
  return -96 * (1 - (1 - p) * (1 - p));
}
const O_ROZRZUT: Pt[] = (() => {
  const rnd = seeded(11);
  return Array.from({ length: O_KROPEK }, () => [rnd(), rnd()] as Pt);
})();

function Odrzut({ t, czernidlo }: { t: number; czernidlo: boolean }): ReactElement {
  const out: ReactElement[] = [];
  const dx = oDx(t);
  const sk = oSkurcz(t);
  for (let i = 0; i < O_KROPEK; i++) {
    const [ra, rb] = O_ROZRZUT[i]!;
    const tWej = 0.07 * i;
    const tWyj = 1.62 + 0.032 * i;
    let p: Pt;
    let op = 0.95;
    if (t < tWej) continue;
    if (t < tWyj) {
      // woda wpływa szczeliną między płaszczem a głową do jamy płaszczowej
      const start: Pt = [O_SZCZELINA[0] + 22 + ra * 30, O_SZCZELINA[1] + 34 + rb * 34];
      p = naLinii([start, O_SZCZELINA, wJamie(i, O_KROPEK, sk)], smooth((t - tWej) / 0.6));
      p = [p[0] + dx, p[1]];
    } else if (t < tWyj + 0.16) {
      const f = (t - tWyj) / 0.16;
      p = naLinii([wJamie(i, O_KROPEK, sk), O_LEJEK_WLOT, O_LEJEK_WYLOT], f);
      p = [p[0] + dx, p[1]];
    } else {
      // strumień po wyjściu z lejka leci dalej sam – zwierzę odjeżdża w przeciwną stronę
      const tw = tWyj + 0.16;
      const e = t - tw;
      const droga = 210 * (1 - Math.exp(-1.5 * e));
      p = [O_LEJEK_WYLOT[0] + oDx(tw) + droga, O_LEJEK_WYLOT[1] + 3 + (rb - 0.5) * (8 + 46 * (1 - Math.exp(-1.2 * e))) + droga * 0.1];
      op = clamp(1.25 - e / 2.2, 0.25, 0.95);
    }
    out.push(<circle key={i} cx={p[0]} cy={p[1]} r={3.6} fill={M.woda} opacity={op} />);
  }
  // chmura z gruczołu czernidłowego: zostaje tam, gdzie wyleciała
  if (czernidlo && t > 1.75) {
    const e = t - 1.75;
    const R = 10 + 50 * smooth(e / 2.3);
    const cx = O_LEJEK_WYLOT[0] + oDx(1.75) + 40 + 66 * smooth(e / 2.3);
    const cy = O_LEJEK_WYLOT[1] + 6;
    out.push(
      <g key="chmura" opacity={0.93}>
        {O_ROZRZUT.slice(0, 9).map(([ra, rb], j) => (
          <circle key={j} cx={cx + (ra - 0.5) * R * 1.5} cy={cy + (rb - 0.5) * R * 1.1} r={R * (0.42 + 0.3 * ((j * 7) % 5) * 0.2)} fill={M.czernidlo} />
        ))}
      </g>,
    );
  }
  return <g pointerEvents="none">{out}</g>;
}

/* ═══════════════════════════ legenda: wspólny plan budowy ═══════════════════════════ */

const LEGENDA: { id: string; kolor: string; x: number; y: number; napis: Record<Zw, string>; brak?: Zw }[] = [
  { id: "glowa", kolor: M.glowa, x: 20, y: 422, napis: { slimak: "głowa", malz: "głowa: brak", glowonog: "głowa" }, brak: "malz" },
  { id: "noga", kolor: M.noga, x: 300, y: 422, napis: { slimak: "noga", malz: "noga", glowonog: "noga: ramiona i lejek" } },
  { id: "worek-trzewiowy", kolor: M.worek, x: 20, y: 452, napis: { slimak: "worek trzewiowy", malz: "worek trzewiowy", glowonog: "worek trzewiowy" } },
  { id: "plaszcz", kolor: M.plaszcz, x: 300, y: 452, napis: { slimak: "płaszcz", malz: "płaszcz", glowonog: "płaszcz" } },
  { id: "muszla", kolor: M.muszla, x: 20, y: 482, napis: { slimak: "muszla: jedna, skręcona", malz: "muszla: dwie połówki", glowonog: "muszla: brak" }, brak: "glowonog" },
];

function Legenda({ z, on }: { z: Zw; on: (id: string) => boolean }) {
  return (
    <>
      {LEGENDA.map((w) => {
        const brak = w.brak === z;
        const a = on(w.id);
        return (
          <SvgPart key={w.id} id={w.id}>
            <rect x={w.x - 6} y={w.y - 24} width={272} height={31} rx={8} fill="transparent" />
            <circle cx={w.x + 10} cy={w.y - 7} r={9} fill={brak ? "none" : w.kolor} stroke={brak ? B.dim : w.kolor} strokeWidth={2} strokeDasharray={brak ? "3 3" : undefined} />
            <text x={w.x + 28} y={w.y} fontSize={22} fontFamily={FONT} fontWeight={a ? 700 : 500} fill={a ? B.accent : brak ? B.dim : B.text} pointerEvents="none">
              {w.napis[z]}
            </text>
          </SvgPart>
        );
      })}
    </>
  );
}

/* ═══════════════════════════ scena ═══════════════════════════ */

const TYTUL: Record<Zw, [string, string]> = {
  slimak: ["ślimak winniczek", " · ślimaki"],
  malz: ["szczeżuja wielka", " · małże"],
  glowonog: ["ośmiornica", " · głowonogi"],
};

export default function MieczakiTrzyGromady() {
  const scene = useScene();
  const raw = String(useSceneValue("zwierze", "slimak")) as Zw;
  const czernidlo = !!useSceneValue("czernidlo", false);
  const podpisy = useSceneValue<boolean>("podpisy", true) !== false;
  const koniec = !!useSceneValue("koniec", false);
  const on = (id: string) => scene.active === id || scene.focus === id;

  let z: Zw = ZW.includes(raw) ? raw : "slimak";
  if (scene.active === "syfony") z = "malz";
  if (scene.active === "skrzela" && z === "slimak") z = "malz";

  const T = z === "malz" ? T_MALZ : T_ODRZUT;
  const play = usePlay(`${z}|${czernidlo}|${scene.step}`, T, scene.motion > 0);
  const t = koniec && play.faza === "idle" ? T : play.t;
  const rusza = z !== "slimak" && (play.faza !== "idle" || koniec);
  const gotowe = rusza && t >= T - 1e-6;

  let l1: string;
  let l2: string;
  if (z === "slimak") {
    l1 = "Te same części ciała mają ten sam kolor";
    l2 = "u ślimaka, małża i głowonoga.";
  } else if (z === "malz") {
    const n = mzZjedzone(t);
    if (!rusza) {
      l1 = "Naciśnij „Filtruj” i śledź";
      l2 = "wodę i drobiny pokarmu.";
    } else if (gotowe) {
      l1 = "Woda wypływa bez pokarmu.";
      l2 = `Do otworu gębowego: ${n} z ${MZ_ILE_POKARMU} drobin.`;
    } else if (t < 1.4) {
      l1 = "Woda z drobinami pokarmu";
      l2 = "wpływa syfonem wpustowym.";
    } else {
      l1 = "Skrzela zatrzymują pokarm.";
      l2 = `Do otworu gębowego: ${n} z ${MZ_ILE_POKARMU} drobin.`;
    }
  } else if (!rusza) {
    l1 = "Naciśnij „Odrzut” i śledź,";
    l2 = "którędy płynie woda.";
  } else if (t < 1.6) {
    l1 = "Płaszcz się rozluźnia: woda";
    l2 = "wpływa do jamy płaszczowej.";
  } else if (t < 2.3) {
    l1 = "Płaszcz się kurczy: woda";
    l2 = "tryska przez lejek.";
  } else if (czernidlo) {
    l1 = "Chmura z gruczołu czernidłowego";
    l2 = "zasłania uciekające zwierzę.";
  } else {
    l1 = "Woda poleciała w prawo,";
    l2 = "zwierzę – w lewo.";
  }

  const [nazwa, gromada] = TYTUL[z];
  const opis = `${nazwa}: schemat budowy z częściami wspólnego planu budowy mięczaków. ${l1} ${l2}`;

  return (
    <SvgStage viewBox="0 0 600 600" role="img" aria-label={opis}>
      <text x={20} y={38} fontSize={23} fontFamily={FONT} fill={B.muted} pointerEvents="none">
        <tspan fill={B.text} fontWeight={700}>
          {nazwa}
        </tspan>
        <tspan fill={B.muted}>{gromada}</tspan>
      </text>

      {z === "slimak" && <Slimak on={on} podpisy={podpisy} />}
      {z === "malz" && (
        <>
          <Malz on={on} podpisy={podpisy} />
          {rusza && <Filtrowanie t={t} />}
        </>
      )}
      {z === "glowonog" && (
        <>
          <g transform={`translate(${(rusza ? oDx(t) : 0).toFixed(1)} 0)`}>
            <Osmiornica on={on} skurcz={rusza ? oSkurcz(t) : 1} q={rusza ? oRamiona(t) : 0} podpisy={podpisy && !rusza} />
          </g>
          {/* woda i chmura na wierzchu – chmura zostaje za odpływającym zwierzęciem */}
          {rusza && <Odrzut t={t} czernidlo={czernidlo} />}
        </>
      )}

      <Legenda z={z} on={on} />

      <rect x={6} y={498} width={588} height={96} rx={16} fill={B.panel} stroke={B.line} pointerEvents="none" />
      {z !== "slimak" && <Guzik x={16} y={516} w={176} h={60} fs={23} label={napisGuzika(play.faza, z === "malz" ? "Filtruj" : "Odrzut", "Jeszcze raz")} onClick={play.toggle} />}
      <Txt x={z === "slimak" ? 24 : 206} y={540} anchor="start" size={22} color={gotowe ? B.accent : B.text}>
        {l1}
      </Txt>
      <Txt x={z === "slimak" ? 24 : 206} y={570} anchor="start" size={22} color={gotowe ? B.accent : B.text}>
        {l2}
      </Txt>
    </SvgStage>
  );
}
