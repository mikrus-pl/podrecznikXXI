/**
 * Konwekcja w pokoju: gdzie postawić grzejnik, a gdzie klimatyzator (SVG, bez three.js).
 * zespół: F7 – fizyka kl. VII SP, lekcja „Konwekcja: dlaczego grzejnik stoi pod oknem, a klimatyzator pod sufitem?”.
 *
 * Co widać: przekrój pokoju z oknem w lewej ścianie i jednym urządzeniem przy tej ścianie (`urzadzenie`):
 *   "grzejnik-dol"  – grzejnik nisko, pod oknem,          "grzejnik-gora" – ten sam grzejnik pod sufitem,
 *   "klima-gora"    – klimatyzator pod sufitem,           "klima-dol"     – klimatyzator przy podłodze.
 * Kółka to porcje powietrza: ogrzana jest większa i pomarańczowa (ta sama masa zajmuje większą objętość – jest
 * rzadsza), schłodzona mniejsza i niebieska (gęstsza). Strzałki pokazują kierunek obiegu.
 *
 * Model (umowny, wartości przykładowe): obieg obejmuje cały pokój tylko wtedy, gdy ogrzane powietrze powstaje NISKO
 * (może się unieść) albo schłodzone WYSOKO (może opaść): `obieg = grzeje !== wysoko`. Wtedy różnica temperatur
 * sufit – podłoga wynosi 2 °C; bez obiegu powietrze układa się warstwami i różnica wynosi 12 °C. Średnia temperatura:
 * 21 °C z grzejnikiem (zima), 24 °C z klimatyzatorem (lato). Termometry pokazują średnia ± połowa różnicy.
 * Rozszerzanie porcji narysowane z dużą przesadą, tory wygładzone, ruch spowolniony.
 *
 * Elementy (id → YAML `parts`): "urzadzenie", "okno", "porcje", "obieg", "sufit", "podloga".
 * Stan (`params` / `state` / `controls`): urzadzenie ("grzejnik-dol"), odtwarzaj (ruch bez końca; bez tego powietrze
 *   porusza się przez 8 s po każdej zmianie).
 */
import { useId, useMemo } from "react";
import { SvgPart, SvgStage, seeded, useScene, useSceneValue } from "../kit";
import { F, FONT, clamp } from "./svg-wspolne";
import { Napis, Strzalka } from "./cisnienie-wspolne";
import { fm, useAnimTime, useBurst } from "./krzywa-grzania-wspolne";
import { Termometr, barwaPorcji, kolorT, usePlansza } from "./konwekcja-prady-wspolne";

const URZ = {
  "grzejnik-dol": { grzeje: true, wysoko: false, srednia: 21, opis: "ogrzane powietrze krąży po całym pokoju" },
  "grzejnik-gora": { grzeje: true, wysoko: true, srednia: 21, opis: "ciepłe powietrze zostaje pod sufitem" },
  "klima-gora": { grzeje: false, wysoko: true, srednia: 24, opis: "chłodne powietrze krąży po całym pokoju" },
  "klima-dol": { grzeje: false, wysoko: false, srednia: 24, opis: "chłodne powietrze zostaje przy podłodze" },
} as const;
type Klucz = keyof typeof URZ;

const N_SUP = 0.55;
const sup = (v: number) => Math.sign(v) * Math.abs(v) ** N_SUP;
const norma = (T: number) => clamp((T - 14) / 17, 0, 1);

function Grzejnik({ x, y, h }: { x: number; y: number; h: number }) {
  const n = 5;
  const w = 10;
  const g = 2.5;
  return (
    <g>
      <rect x={x - 2} y={y + 7} width={n * (w + g) + 1.5} height={5} rx={2.5} fill={F.hot} fillOpacity={0.5} />
      <rect x={x - 2} y={y + h - 12} width={n * (w + g) + 1.5} height={5} rx={2.5} fill={F.hot} fillOpacity={0.5} />
      {Array.from({ length: n }, (_, k) => (
        <rect key={k} x={x + k * (w + g)} y={y} width={w} height={h} rx={5} fill="#3a2418" stroke={F.hot} strokeWidth={1.8} />
      ))}
    </g>
  );
}

function Klimatyzator({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <rect x={x} y={y} width={66} height={30} rx={9} fill="#142a36" stroke={F.cold} strokeWidth={1.8} />
      <line x1={x + 8} y1={y + 21} x2={x + 58} y2={y + 21} stroke={F.cold} strokeWidth={2.4} strokeLinecap="round" />
      {[0, 1, 2].map((k) => (
        <line key={k} x1={x + 10 + k * 8} y1={y + 9} x2={x + 15 + k * 8} y2={y + 9} stroke={F.cold} strokeOpacity={0.7} strokeWidth={1.6} strokeLinecap="round" />
      ))}
      <circle cx={x + 55} cy={y + 9} r={2} fill={F.accent} />
    </g>
  );
}

export default function KonwekcjaWPokoju() {
  const scene = useScene();
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
  const { ref, W, H, fs, fsS } = usePlansza(430, 640);
  const kluczIn = String(useSceneValue("urzadzenie", "grzejnik-dol"));
  const klucz: Klucz = kluczIn in URZ ? (kluczIn as Klucz) : "grzejnik-dol";
  const u = URZ[klucz];
  const play = !!useSceneValue("odtwarzaj", false);
  const ruch = scene.motion > 0;
  const burst = useBurst(`${klucz}|${scene.step}`, 8, ruch);
  const t = useAnimTime((play || burst) && ruch);

  /* ── model ── */
  const obieg = u.grzeje !== u.wysoko;
  const dT = obieg ? 2 : 12;
  const tSufit = u.srednia + dT / 2;
  const tPodloga = u.srednia - dT / 2;

  /* ── geometria ── */
  const x0 = 18;
  const x1 = W - 18;
  const yS = 38;
  const hR = clamp((x1 - x0) / 1.45, 285, 335);
  const yP = yS + hR;
  const yOknoG = yS + hR * 0.34;
  const yOknoD = yS + hR * 0.66;
  const hGrz = 70;
  const yUrz = u.grzeje ? (u.wysoko ? yS + 9 : yP - hGrz - 8) : u.wysoko ? yS + 10 : yP - 40;
  const cxr = (x0 + x1) / 2 - 12;
  const a = (x1 - x0) / 2 - 78;
  const b = hR / 2 - 34;
  const dir = u.grzeje ? 1 : -1;
  const thUrz = u.grzeje ? (3 * Math.PI) / 4 : (5 * Math.PI) / 4;
  const pkt = (th: number, r = 1) => ({ x: cxr + a * r * sup(Math.cos(th)), y: (yS + yP) / 2 + b * r * sup(Math.sin(th)) });
  /** nadwyżka temperatury porcji w miejscu o kącie th: najcieplej (najchłodniej) tuż za urządzeniem */
  const eNa = (th: number) => {
    const uu = ((((th - thUrz) * dir) / (2 * Math.PI)) % 1 + 1) % 1;
    const g = 0.3 + 0.7 * Math.cos(2 * Math.PI * (uu - 0.08));
    return u.grzeje ? g : -g;
  };

  const porcje = useMemo(() => {
    const rnd = seeded(5);
    const duze = Array.from({ length: 10 }, (_, k) => ({ r: 1, th: (k / 10) * 2 * Math.PI + rnd() * 0.2, k: 1 }));
    const male = Array.from({ length: 5 }, (_, k) => ({ r: 0.56, th: (k / 5) * 2 * Math.PI + rnd() * 0.3, k: 1.25 }));
    const stoja = Array.from({ length: 11 }, () => ({ x: rnd(), y: rnd() }));
    const lokalne = Array.from({ length: 5 }, (_, k) => ({ th: (k / 5) * 2 * Math.PI + rnd() * 0.3 }));
    return { krazace: [...duze, ...male], stoja, lokalne };
  }, []);

  /* komórka lokalna przy urządzeniu, gdy obiegu w całym pokoju nie ma */
  const lx = x0 + 150;
  const ly = u.wysoko ? yS + 46 : yP - 46;
  const la = 78;
  const lb = 24;
  const lokalny = (th: number) => ({ x: lx + la * sup(Math.cos(th)), y: ly + lb * sup(Math.sin(th)) });

  const strzalka = (thA: number, thB: number, key: string) => {
    const A = pkt(dir > 0 ? thA : thB, 0.79);
    const B = pkt(dir > 0 ? thB : thA, 0.79);
    return <Strzalka key={key} x1={A.x} y1={A.y} x2={B.x} y2={B.y} c={barwaPorcji(eNa((thA + thB) / 2))} w={4} head={12} op={0.9} />;
  };
  const stopnie = (d: number) => (d * Math.PI) / 180;

  return (
    <SvgStage ref={ref} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Konwekcja w pokoju: ${u.opis}; pod sufitem ${tSufit} °C, przy podłodze ${tPodloga} °C`}>
      <defs>
        <linearGradient id={`${uid}-pow`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={kolorT(norma(tSufit))} />
          <stop offset="1" stopColor={kolorT(norma(tPodloga))} />
        </linearGradient>
      </defs>
      <g fontFamily={FONT}>
        {/* pokój: powietrze, ściany, podłoga */}
        <rect x={x0} y={yS} width={x1 - x0} height={hR} fill={`url(#${uid}-pow)`} fillOpacity={obieg ? 0.18 : 0.3} />
        <g pointerEvents="none" stroke={F.metal} strokeOpacity={0.75} strokeLinecap="round">
          <line x1={x0 - 4} y1={yS} x2={x1 + 4} y2={yS} strokeWidth={5} />
          <line x1={x1} y1={yS} x2={x1} y2={yP} strokeWidth={5} />
          <line x1={x0} y1={yS} x2={x0} y2={yOknoG} strokeWidth={5} />
          <line x1={x0} y1={yOknoD} x2={x0} y2={yP} strokeWidth={5} />
          <line x1={x0 - 6} y1={yP + 2} x2={x1 + 6} y2={yP + 2} strokeWidth={6} strokeOpacity={0.9} />
        </g>
        <SvgPart id="okno" anchor={[x0 + 26, yOknoG - 16]}>
          <rect x={x0 - 5} y={yOknoG} width={10} height={yOknoD - yOknoG} fill={F.cold} fillOpacity={0.18} stroke={F.cold} strokeWidth={1.6} />
          <line x1={x0} y1={yOknoG} x2={x0} y2={yOknoD} stroke={F.cold} strokeOpacity={0.8} strokeWidth={1.4} pointerEvents="none" />
          {/* zimą przy chłodnej szybie powietrze oddaje ciepło, gęstnieje i opada wzdłuż ściany */}
          {u.grzeje && <Strzalka x1={x0 + 13} y1={yOknoG + 6} x2={x0 + 13} y2={u.wysoko ? yOknoD + 40 : yUrz - 6} c={F.cold} w={3} head={10} op={0.9} />}
          <Napis x={x0 + (u.grzeje ? 24 : 12)} y={(yOknoG + yOknoD) / 2 + 5} s="okno" fs={fsS} c={F.cold} halo />
        </SvgPart>

        <SvgPart id="urzadzenie" anchor={[x0 + 96, u.wysoko ? yUrz + 26 : yUrz + 10]}>
          {u.grzeje ? <Grzejnik x={x0 + 10} y={yUrz} h={hGrz} /> : <Klimatyzator x={x0 + 8} y={yUrz} />}
        </SvgPart>

        <SvgPart id="obieg" anchor={[cxr, (yS + yP) / 2]}>
          {obieg ? (
            <g pointerEvents="none">
              {strzalka(stopnie(158), stopnie(202), "l")}
              {strzalka(stopnie(246), stopnie(294), "g")}
              {strzalka(stopnie(338), stopnie(382), "p")}
              {strzalka(stopnie(66), stopnie(114), "d")}
            </g>
          ) : (
            <line x1={x0 + 6} y1={u.wysoko ? yS + 88 : yP - 88} x2={x1 - 6} y2={u.wysoko ? yS + 88 : yP - 88} stroke={F.text} strokeOpacity={0.35} strokeWidth={1.4} strokeDasharray="5 6" pointerEvents="none" />
          )}
        </SvgPart>

        <SvgPart id="porcje" anchor={[cxr + a * 0.5, yS + hR * 0.5]}>
          {obieg
            ? porcje.krazace.map((p, k) => {
                const th = p.th + dir * 0.5 * p.k * t;
                const e = eNa(th);
                const q = pkt(th, p.r);
                return <circle key={k} cx={q.x} cy={q.y} r={9 * (1 + 0.24 * clamp(e, -0.7, 1))} fill={barwaPorcji(e)} fillOpacity={0.9} stroke={F.ink} strokeWidth={1.5} />;
              })
            : [
                ...porcje.lokalne.map((p, k) => {
                  const th = p.th + dir * 0.7 * t;
                  const q = lokalny(th);
                  const e = u.grzeje ? 0.9 : -0.9;
                  return <circle key={`l${k}`} cx={q.x} cy={q.y} r={9 * (1 + 0.24 * clamp(e, -0.7, 1))} fill={barwaPorcji(e)} fillOpacity={0.9} stroke={F.ink} strokeWidth={1.5} />;
                }),
                ...porcje.stoja.map((p, k) => {
                  // pozostałe porcje stoją warstwami: wyżej cieplejsze, niżej chłodniejsze
                  const yTop = u.wysoko ? yS + 104 : yS + 24;
                  const yBot = u.wysoko ? yP - 22 : yP - 104;
                  const x = x0 + 84 + ((k * 0.618 + p.x * 0.15) % 1) * (x1 - x0 - 190);
                  const y = yTop + ((k + 0.5) / porcje.stoja.length) * (yBot - yTop) + (p.y - 0.5) * 10;
                  const T = tSufit - (dT * (y - yS)) / hR;
                  const e = clamp((T - u.srednia) / (dT / 2), -1, 1);
                  return <circle key={`s${k}`} cx={x} cy={y} r={9 * (1 + 0.24 * clamp(e, -0.7, 1))} fill={barwaPorcji(e)} fillOpacity={0.9} stroke={F.ink} strokeWidth={1.5} />;
                }),
              ]}
        </SvgPart>

        <SvgPart id="sufit" anchor={[x1 - 96, yS + 34]}>
          <Termometr x={x1 - 16} yGora={yS + 10} yDol={yS + 50} frac={norma(tSufit)} kolor={kolorT(norma(tSufit))} />
          <Napis x={x1 - 31} y={yS + 40} s={`${fm(tSufit, 0)} °C`} fs={fs + 1} c={kolorT(norma(tSufit))} w={700} a="end" halo />
        </SvgPart>
        <SvgPart id="podloga" anchor={[x1 - 96, yP - 30]}>
          <Termometr x={x1 - 16} yGora={yP - 56} yDol={yP - 16} frac={norma(tPodloga)} kolor={kolorT(norma(tPodloga))} />
          <Napis x={x1 - 31} y={yP - 24} s={`${fm(tPodloga, 0)} °C`} fs={fs + 1} c={kolorT(norma(tPodloga))} w={700} a="end" halo />
        </SvgPart>

        <Napis x={x0} y={yP + 40} s={u.opis} fs={fs} w={700} />
        <Napis x={x0} y={yP + 40 + fsS * 1.6} s={`między sufitem a podłogą: ${fm(dT, 0)} °C różnicy`} fs={fsS} c={F.muted} />
      </g>
    </SvgStage>
  );
}
