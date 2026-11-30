/**
 * Wzory i izomery węgla (SVG, bez three.js) – chemia kl. II LO, zespół: C2. Lekcje: `teoria-strukturalna-i-wzory-organiczne`,
 * `izomeria-konstytucyjna`, `nazewnictwo-systematyczne-i-zwyczajowe`, `powtorka-wstep-do-chemii-organicznej`,
 * a także `wiazania-wodorowe-i-wlasciwosci-fizyczne`, `rozpoznawanie-grup-w-lekach-i-naturze`, `gra-planszowa-chemia-organiczna`.
 *
 * Jedna cząsteczka w czterech zapisach (`zapis`), z płynnym przejściem – te same atomy przesuwają się między układami:
 *   "model"           – model kulkowo-pręcikowy w rzucie przestrzennym (C grafitowy, H jasny, O czerwony – jak w
 *                       `chemia/alkany-i-alkohole`); wszystkie kąty między wiązaniami 109,5°, łańcuch jest zygzakiem;
 *                       suwak `obrot` obraca model wokół osi pionowej;
 *   "strukturalny"    – każdy atom i każda kreska;
 *   "polstrukturalny" – grupy CH₃, CH₂, CH, OH; widać tylko wiązania szkieletu;
 *   "szkieletowy"     – zygzak: koniec i załamanie = atom C, heteroatom (O, OH) pisany jawnie; `ukryte` dopisuje przy
 *                       wierzchołkach kropki i „schowane” grupy CHₙ (4 − liczba kresek).
 * Trzy widoki (`widok`):
 *   "wzory"    – jedna cząsteczka wybrana przez `czasteczka`;
 *   "izomery"  – komplet izomerów konstytucyjnych wzoru `wzor`: C4H10 (2), C5H12 (3), C6H14 (5), C4H10O (7: 4 alkohole
 *                i 3 etery), C2H6O (2), C3H8O (3); pasek miniatur szkieletowych – kliknięcie wybiera izomer (`nr`);
 *                `pokaz` ogranicza liczbę odsłoniętych miniatur (reszta to „?” – strategia skracania łańcucha krok po
 *                kroku), `nazwy: false` zakrywa nazwę, klasę i temperaturę wrzenia (zagadka);
 *   "pulapka"  – „pułapka zgiętego łańcucha”: cztery rysunki z lekcji o izomerii (`rysunek` 1–4) i jeden model 3D.
 *                Kliknięcie rysunku ustawia model tak, jak go narysowano: `obrot` (wokół osi pionowej), `przewrot`
 *                (wokół osi poziomej) i `skret` (obrót końca łańcucha wokół wiązania C2–C3). Wiązania się nie
 *                zmieniają – to wciąż 2-metylobutan.
 * `lancuch: true` wyróżnia łańcuch główny i numeruje jego atomy (lokanty) – we wszystkich zapisach i widokach.
 *
 * Geometria, liczby atomów i wzór sumaryczny są liczone z opisu cząsteczki (plik `wzory-i-izomery-wegla-wspolne.tsx`).
 *
 * Elementy (`parts`): "atom-c", "atom-h", "atom-o", "wiazania", "lancuch-glowny", "wzor-sumaryczny", "nazwa",
 *   "opis-zapisu", "izomery" (pasek miniatur), "rysunki" (cztery rysunki w widoku pułapki), "model-3d".
 * Klucze stanu (`controls` / `state` / `params`):
 *   widok ("wzory"), zapis ("model"), czasteczka ("butan" – id z pliku wspólnego, np. "propan-2-ol", "etanol"),
 *   wzor ("C5H12"), nr (1), pokaz (99), nazwy (true), sumaryczny (true – false zakrywa wzór sumaryczny, wzór
 *   półstrukturalny w panelu i liczby atomów: zagadka „odczytaj z rysunku”), lancuch (false), ukryte (false),
 *   obrot (0, stopnie), przewrot (0), skret (0), rysunek (1).
 */
import type { ReactElement } from "react";
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { useTween } from "../matematyka/wspolne-2d";
import { C, FONT, ciemnyTekst, clamp, kolorPierwiastka } from "./svg-wspolne";
import { Tx, szer, useSzeroko } from "./wieza-destylacyjna-i-spalanie-wspolne";
import { CZASTECZKI, GRUPY, RYSUNKI, grupa, rzut, skrec, type Czasteczka, type P2, type V3 } from "./wzory-i-izomery-wegla-wspolne";

type Zapis = "model" | "strukturalny" | "polstrukturalny" | "szkieletowy";
const ZAPISY: Zapis[] = ["model", "strukturalny", "polstrukturalny", "szkieletowy"];
const PODPIS: Record<Zapis, string> = {
  model: "model kulkowo-pręcikowy",
  strukturalny: "wzór strukturalny",
  polstrukturalny: "wzór półstrukturalny",
  szkieletowy: "wzór szkieletowy",
};
const R_KULI: Record<string, number> = { C: 0.4, O: 0.38, H: 0.26 };
const KLASA: Record<Czasteczka["klasa"], string> = { alkan: "alkan", alkohol: "alkohol (grupa –OH)", eter: "eter (C–O–C)" };

interface Box {
  x: number;
  y: number;
  w: number;
  h: number;
}

function ramka(pts: { x: number; y: number }[]) {
  let x0 = Infinity;
  let x1 = -Infinity;
  let y0 = Infinity;
  let y1 = -Infinity;
  for (const p of pts) {
    x0 = Math.min(x0, p.x);
    x1 = Math.max(x1, p.x);
    y0 = Math.min(y0, p.y);
    y1 = Math.max(y1, p.y);
  }
  return { x0, x1, y0, y1 };
}

/** Układ płaski: współrzędne kratki → piksele wokół środka pola, pomniejszone, gdy rysunek się nie mieści. */
function plaski(coords: P2[], kx: number, ky: number, mx: number, my: number, w: number, h: number) {
  const pts = coords.map(([x, y]) => ({ x: x * kx, y: y * ky }));
  const b = ramka(pts);
  const f = Math.min(1, w / (b.x1 - b.x0 + 2 * mx), h / (b.y1 - b.y0 + 2 * my));
  const cx = (b.x0 + b.x1) / 2;
  const cy = (b.y0 + b.y1) / 2;
  return { f, pts: pts.map((p) => ({ x: (p.x - cx) * f, y: (p.y - cy) * f })) };
}

interface CzastProps {
  cz: Czasteczka;
  /** położenia 3D (po ewentualnym skręceniu wokół wiązania) */
  m: V3[];
  /** inna kratka wzoru półstrukturalnego dla atomów ciężkich (rysunki pułapki) */
  pAlt?: P2[];
  box: Box;
  /** wagi zapisów: model, strukturalny, półstrukturalny, szkieletowy (suma 1) */
  wagi: number[];
  obrot: number;
  przewrot: number;
  lancuch: boolean;
  ukryte: boolean;
  fs: number;
  /** model może się obracać wokół obu osi – skala z promienia kuli opisanej */
  sfera?: boolean;
  /** elementy klikalne (`parts`) i znaczniki */
  czesci?: boolean;
}

/** Cząsteczka narysowana jako mieszanka czterech zapisów (wagi) – atomy płyną między układami. */
function Czast({ cz, m, pAlt, box, wagi, obrot, przewrot, lancuch, ukryte, fs, sfera = false, czesci = true }: CzastProps) {
  const [wM, wS, wP, wK] = [wagi[0] ?? 0, wagi[1] ?? 0, wagi[2] ?? 0, wagi[3] ?? 0];
  const at = cz.atomy;
  const cx = box.x + box.w / 2;
  const cy = box.y + box.h / 2;

  // ── model ──
  let sx = 0;
  let sy = 0;
  let sz = 0;
  for (let i = 0; i < cz.ciezkie; i++) {
    sx += m[i]![0];
    sy += m[i]![1];
    sz += m[i]![2];
  }
  const sr: V3 = [sx / cz.ciezkie, sy / cz.ciezkie, sz / cz.ciezkie];
  let R = 0;
  let Rxz = 0;
  let Ymax = 0;
  const wzgl = m.map((p) => {
    const v: V3 = [p[0] - sr[0], p[1] - sr[1], p[2] - sr[2]];
    R = Math.max(R, Math.hypot(v[0], v[1], v[2]));
    Rxz = Math.max(Rxz, Math.hypot(v[0], v[2]));
    Ymax = Math.max(Ymax, Math.abs(v[1]));
    return v;
  });
  const cap = fs * 2.5;
  const sc = sfera ? Math.min(cap, Math.min(box.w, box.h) / 2 / (R + 0.3)) : Math.min(cap, box.w / 2 / (Rxz + 0.5), box.h / 2 / (Ymax + 0.26 * Rxz + 0.5));
  const M = wzgl.map((v) => {
    const r = rzut(v, obrot, przewrot);
    return { x: r.x * sc, y: r.y * sc, z: r.z };
  });

  // ── zapisy płaskie ──
  const fsS0 = fs * 1.3;
  const fsP0 = fs * 1.25;
  const fsK0 = fs * 1.15;
  const S = plaski(at.map((a) => a.s), fsS0 * 1.85, fsS0 * 1.85, fsS0 * 0.6, fsS0 * 0.7, box.w, box.h);
  const pc = (i: number): P2 => {
    const a = at[i]!;
    const j = a.rodzic >= 0 ? a.rodzic : i;
    return pAlt?.[j] ?? at[j]!.p;
  };
  const Pu = plaski(at.map((_, i) => pc(i)), fsP0 * 3.15, fsP0 * 2.2, fsP0 * 1.3, fsP0 * 0.8, box.w, box.h);
  const K = plaski(at.map((a) => a.k), fsK0 * 2.6, fsK0 * 2.6, fsK0 * 1.5, fsK0 * 1.0, box.w, box.h);
  const fsS = fsS0 * S.f;
  const fsP = fsP0 * Pu.f;
  const fsK = fsK0 * K.f;

  const pos = at.map((_, i) => ({
    x: cx + wM * M[i]!.x + wS * S.pts[i]!.x + wP * Pu.pts[i]!.x + wK * K.pts[i]!.x,
    y: cy + wM * M[i]!.y + wS * S.pts[i]!.y + wP * Pu.pts[i]!.y + wK * K.pts[i]!.y,
    z: M[i]!.z,
  }));
  const napis = at.map((a) => (a.el === "H" ? "H" : grupa(a)));
  const pol = at.map((_, i) => szer(napis[i]!, fsP) / 2 + fsP * 0.12);
  const rKuli = at.map((a) => (R_KULI[a.el] ?? 0.3) * sc);

  // łańcuch główny: numery atomów i wiązania między kolejnymi lokantami
  const numer = new Map<number, number>();
  cz.lokanty.forEach((i, k) => numer.set(i, k + 1));
  const wLancuchu = (a: number, b: number) => lancuch && numer.has(a) && numer.has(b) && Math.abs(numer.get(a)! - numer.get(b)!) === 1;

  // ── wiązania ──
  const widacH = wM + wS;
  const odstep = (i: number, ux: number, uy: number) => {
    const a = at[i]!;
    const gP = Math.abs(ux) * pol[i]! + Math.abs(uy) * fsP * 0.62;
    const gK = a.el === "O" ? Math.abs(ux) * (a.nH ? fsK * 0.72 : fsK * 0.42) + Math.abs(uy) * fsK * 0.6 : 0;
    return wM * rKuli[i]! * 0.8 + wS * fsS * 0.56 + wP * gP + wK * gK;
  };
  const kreski: ReactElement[] = [];
  cz.wiazania.forEach(([a, b], i) => {
    const zH = at[a]!.el === "H" || at[b]!.el === "H";
    const op = zH ? clamp(widacH * 1.6 - 0.3, 0, 1) : 1;
    if (op < 0.02) return;
    const A = pos[a]!;
    const B = pos[b]!;
    const dx = B.x - A.x;
    const dy = B.y - A.y;
    const L = Math.hypot(dx, dy);
    if (L < 2) return;
    const ux = dx / L;
    const uy = dy / L;
    const gA = Math.min(odstep(a, ux, uy), L * 0.42);
    const gB = Math.min(odstep(b, ux, uy), L * 0.42);
    const gl = wLancuchu(a, b);
    kreski.push(
      <line
        key={i}
        x1={A.x + ux * gA}
        y1={A.y + uy * gA}
        x2={B.x - ux * gB}
        y2={B.y - uy * gB}
        stroke={gl ? C.accent : wM > 0.5 ? "rgba(235,238,255,0.72)" : "rgba(235,238,255,0.62)"}
        strokeWidth={(gl ? 1.25 : 1) * (wM * clamp(sc * 0.11, 3, 6.5) + (1 - wM) * clamp(fs * 0.13, 2.2, 3.2))}
        strokeLinecap="round"
        opacity={op}
      />,
    );
  });

  // ── atomy ──
  const atom = (i: number) => {
    const a = at[i]!;
    const p = pos[i]!;
    const ciezki = a.el !== "H";
    if (!ciezki && widacH < 0.03) return null;
    const fill = kolorPierwiastka(a.el);
    const rr = rKuli[i]!;
    const kolor = a.el === "O" ? kolorPierwiastka("O") : C.text;
    return (
      <g key={i}>
        {wM > 0.02 && (
          <g opacity={wM}>
            <circle cx={p.x} cy={p.y} r={rr} fill={fill} stroke={lancuch && numer.has(i) ? C.accent : a.el === "C" ? "rgba(255,255,255,0.6)" : "rgba(13,12,24,0.55)"} strokeWidth={lancuch && numer.has(i) ? 2.6 : 1.4} />
            {rr > 10 && (
              <text x={p.x} y={p.y} dy="0.35em" textAnchor="middle" fontSize={clamp(rr * 0.95, 11, 24)} fontWeight={700} fill={ciemnyTekst(fill) ? C.ink : C.text} fontFamily={FONT} pointerEvents="none">
                {a.el}
              </text>
            )}
          </g>
        )}
        {wS > 0.02 && (
          <text x={p.x} y={p.y} dy="0.36em" textAnchor="middle" fontSize={fsS} fontWeight={a.el === "C" ? 750 : 600} fill={a.el === "H" && a.rodzic >= 0 && at[a.rodzic]!.el === "O" ? kolorPierwiastka("O") : kolor} fontFamily={FONT} opacity={wS}>
            {a.el}
          </text>
        )}
        {ciezki && wP > 0.02 && <Tx x={p.x} y={p.y + fsP * 0.36} s={napis[i]!} size={fsP} weight={650} color={kolor} anchor="middle" opacity={wP} />}
        {a.el === "O" && wK > 0.02 && (
          <text x={p.x} y={p.y} dy="0.36em" textAnchor="middle" fontSize={fsK} fontWeight={700} fill={kolor} fontFamily={FONT} opacity={wK}>
            {a.nH ? "OH" : "O"}
          </text>
        )}
      </g>
    );
  };
  const kolejnosc = at.map((_, i) => i).sort((i, j) => pos[i]!.z - pos[j]!.z);
  const idCzesci = (el: string) => (el === "C" ? "atom-c" : el === "O" ? "atom-o" : "atom-h");
  const pierwszy: Record<string, number> = {};
  at.forEach((a, i) => {
    const id = idCzesci(a.el);
    if (pierwszy[id] === undefined || pos[i]!.y < pos[pierwszy[id]!]!.y) pierwszy[id] = i;
  });

  // kierunek „od wiązań” – tam stawiamy numer atomu i podpowiedź o ukrytych H
  const odWiazan = (i: number): [number, number] => {
    let vx = 0;
    let vy = 0;
    for (const [a, b] of cz.wiazania) {
      const j = a === i ? b : b === i ? a : -1;
      if (j < 0 || at[j]!.el === "H") continue;
      const dx = pos[j]!.x - pos[i]!.x;
      const dy = pos[j]!.y - pos[i]!.y;
      const L = Math.hypot(dx, dy) || 1;
      vx -= dx / L;
      vy -= dy / L;
    }
    const L = Math.hypot(vx, vy);
    return L < 0.35 ? [-0.707, -0.707] : [vx / L, vy / L];
  };

  const numery: ReactElement[] = [];
  if (lancuch) {
    cz.lokanty.forEach((i, k) => {
      const p = pos[i]!;
      let [dx, dy] = odWiazan(i);
      // we wzorze strukturalnym nad i pod C stoją atomy H – numer zawsze po skosie
      dx = dx * (1 - wS) + -0.707 * wS;
      dy = dy * (1 - wS) + -0.707 * wS;
      const L = Math.hypot(dx, dy) || 1;
      dx /= L;
      dy /= L;
      const d = wM * (rKuli[i]! + fs * 0.72) + wS * fsS * 0.82 + wP * (Math.abs(dx) * (pol[i]! + fs * 0.5) + Math.abs(dy) * fsP * 1.0) + wK * fs * 0.8;
      numery.push(
        <text key={k} x={p.x + dx * d} y={p.y + dy * d} dy="0.35em" textAnchor="middle" fontSize={fs * 0.82} fontWeight={750} fill={C.accent} fontFamily={FONT}>
          {k + 1}
        </text>,
      );
    });
  }

  const podpowiedzi: ReactElement[] = [];
  if (ukryte && wK > 0.6) {
    for (let i = 0; i < cz.ciezkie; i++) {
      if (at[i]!.el !== "C") continue;
      const p = pos[i]!;
      const [dx, dy] = odWiazan(i);
      const d = fsK * 0.95;
      podpowiedzi.push(
        <g key={i} opacity={(wK - 0.6) * 2.5}>
          <circle cx={p.x} cy={p.y} r={fsK * 0.2} fill={C.accent} />
          <Tx x={p.x + dx * d * (1 + 0.5 * Math.abs(dx))} y={p.y + dy * d + fsK * 0.3} s={napis[i]!} size={fsK * 0.82} color={C.accent} weight={650} anchor="middle" />
        </g>,
      );
    }
  }

  if (!czesci) {
    return (
      <g pointerEvents="none">
        {kreski}
        {kolejnosc.map(atom)}
        {numery}
      </g>
    );
  }
  return (
    <>
      <SvgPart id="wiazania">{kreski}</SvgPart>
      {kolejnosc.map((i) => {
        const a = at[i]!;
        const el = atom(i);
        if (!el) return null;
        const id = idCzesci(a.el);
        const p = pos[i]!;
        return (
          <SvgPart key={i} id={id} anchor={pierwszy[id] === i ? [p.x + (a.el === "H" ? -22 : 24), p.y - 26] : undefined}>
            {el}
          </SvgPart>
        );
      })}
      {(numery.length > 0 || podpowiedzi.length > 0) && (
        <SvgPart id="lancuch-glowny">
          {numery}
          {podpowiedzi}
        </SvgPart>
      )}
    </>
  );
}

/** Miniatura szkieletowa izomeru – przycisk w pasku. */
function Miniatura({ cz, box, nr, wybrana, zakryta, fs, onClick }: { cz: Czasteczka; box: Box; nr: number; wybrana: boolean; zakryta: boolean; fs: number; onClick: () => void }) {
  const pts = cz.atomy.slice(0, cz.ciezkie).map((a) => ({ x: a.k[0], y: a.k[1] }));
  const b = ramka(pts);
  const mx = fs * 0.9;
  const k = Math.min((box.w - 2 * mx) / Math.max(0.6, b.x1 - b.x0), (box.h - fs * 1.0) / Math.max(0.6, b.y1 - b.y0), fs * 1.9);
  const cx = box.x + box.w / 2 + fs * 0.35;
  const cy = box.y + box.h / 2;
  const P = pts.map((p) => ({ x: cx + (p.x - (b.x0 + b.x1) / 2) * k, y: cy + (p.y - (b.y0 + b.y1) / 2) * k }));
  const klik = () => {
    if (!zakryta) onClick();
  };
  return (
    <g
      role="button"
      tabIndex={zakryta ? -1 : 0}
      aria-label={zakryta ? `izomer ${nr} – jeszcze nieodkryty` : `izomer ${nr}`}
      aria-pressed={wybrana}
      style={{ cursor: zakryta ? "default" : "pointer" }}
      onClick={(e) => {
        e.stopPropagation();
        klik();
      }}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          klik();
        }
      }}
    >
      <rect x={box.x} y={box.y} width={box.w} height={box.h} rx={12} fill={wybrana ? "rgba(200,242,87,0.1)" : C.panel} stroke={wybrana ? C.accent : C.line} strokeWidth={wybrana ? 2.2 : 1.2} strokeDasharray={zakryta ? "5 5" : undefined} />
      <text x={box.x + fs * 0.55} y={box.y + fs * 1.05} fontSize={fs * 0.78} fontWeight={700} fill={wybrana ? C.accent : C.muted} fontFamily={FONT}>
        {nr}
      </text>
      {zakryta ? (
        <text x={box.x + box.w / 2} y={cy} dy="0.36em" textAnchor="middle" fontSize={fs * 1.3} fontWeight={700} fill={C.dim} fontFamily={FONT}>
          ?
        </text>
      ) : (
        <g pointerEvents="none">
          {cz.wiazania
            .filter(([a, c]) => a < cz.ciezkie && c < cz.ciezkie)
            .map(([a, c], i) => {
              const A = P[a]!;
              const B = P[c]!;
              const L = Math.hypot(B.x - A.x, B.y - A.y) || 1;
              const gA = cz.atomy[a]!.el === "O" ? Math.min(fs * 0.5, L * 0.4) : 0;
              const gB = cz.atomy[c]!.el === "O" ? Math.min(fs * 0.5, L * 0.4) : 0;
              const ux = (B.x - A.x) / L;
              const uy = (B.y - A.y) / L;
              return <line key={i} x1={A.x + ux * gA} y1={A.y + uy * gA} x2={B.x - ux * gB} y2={B.y - uy * gB} stroke={wybrana ? C.text : C.muted} strokeWidth={2.2} strokeLinecap="round" />;
            })}
          {cz.atomy.slice(0, cz.ciezkie).map((a, i) =>
            a.el === "O" ? (
              <text key={i} x={P[i]!.x} y={P[i]!.y} dy="0.36em" textAnchor="middle" fontSize={fs * 0.72} fontWeight={700} fill={kolorPierwiastka("O")} fontFamily={FONT}>
                {a.nH ? "OH" : "O"}
              </text>
            ) : null,
          )}
        </g>
      )}
    </g>
  );
}

const liczbaPoPolsku = (n: number, f: [string, string, string]) => {
  if (n === 1) return f[0];
  const d = n % 10;
  const s = n % 100;
  return d >= 2 && d <= 4 && !(s >= 12 && s <= 14) ? f[1] : f[2];
};

export default function WzoryIIzomeryWegla() {
  const scene = useScene();
  const { ref, wide } = useSzeroko();
  const widokIn = String(useSceneValue("widok", "wzory"));
  const zapisIn = String(useSceneValue("zapis", "model"));
  const idIn = String(useSceneValue("czasteczka", "butan"));
  const wzorIn = String(useSceneValue("wzor", "C5H12"));
  const nrIn = Number(useSceneValue("nr", 1)) || 1;
  const pokazIn = Number(useSceneValue("pokaz", 99)) || 99;
  const nazwy = useSceneValue<unknown>("nazwy", true) !== false;
  const lancuch = !!useSceneValue("lancuch", false);
  const ukryte = !!useSceneValue("ukryte", false);
  const sumaryczny = useSceneValue<unknown>("sumaryczny", true) !== false;
  const obrotIn = Number(useSceneValue("obrot", 0)) || 0;
  const przewrotIn = Number(useSceneValue("przewrot", 0)) || 0;
  const skretIn = Number(useSceneValue("skret", 0)) || 0;
  const rysunek = clamp(Math.round(Number(useSceneValue("rysunek", 1)) || 1), 1, 4);

  const widok = widokIn === "izomery" || widokIn === "pulapka" ? widokIn : "wzory";
  const zapis: Zapis = (ZAPISY as string[]).includes(zapisIn) ? (zapisIn as Zapis) : "model";
  const wzor = GRUPY[wzorIn] ? wzorIn : "C5H12";
  const grupaIzo = GRUPY[wzor]!;
  const nr = clamp(Math.round(nrIn), 1, grupaIzo.length);
  const pokaz = clamp(Math.round(pokazIn), 1, grupaIzo.length);
  const cz = widok === "pulapka" ? CZASTECZKI["pulapka"]! : widok === "izomery" ? CZASTECZKI[grupaIzo[Math.min(nr, pokaz) - 1]!]! : (CZASTECZKI[idIn] ?? CZASTECZKI["butan"]!);

  const anim = scene.motion > 0;
  const cel = widok === "pulapka" ? [1, 0, 0, 0] : ZAPISY.map((z) => (z === zapis ? 1 : 0));
  const tw = useTween([...cel, obrotIn, przewrotIn, skretIn], 7, anim);
  const wagi = tw.slice(0, 4);
  const obrot = tw[4] ?? obrotIn;
  const przewrot = tw[5] ?? przewrotIn;
  const skret = tw[6] ?? skretIn;

  const fs = wide ? 18 : 22;
  const W = wide ? 940 : 560;

  /* ───────────── widok: pułapka zgiętego łańcucha ───────────── */
  if (widok === "pulapka") {
    const H = wide ? 500 : 626;
    const karty: Box[] = wide
      ? [0, 1, 2, 3].map((i) => ({ x: 16 + (i % 2) * 232, y: 48 + Math.floor(i / 2) * 222, w: 220, h: 208 }))
      : [0, 1, 2, 3].map((i) => ({ x: 12 + (i % 2) * 272, y: 44 + Math.floor(i / 2) * 132, w: 264, h: 124 }));
    const mb: Box = wide ? { x: 496, y: 48, w: 428, h: 352 } : { x: 12, y: 312, w: 536, h: 240 };
    const m3 = skrec(cz, 2, 1, skret);
    const wybierz = (i: number) => {
      const r = RYSUNKI[i]!;
      if (rysunek !== i + 1) scene.setValue("rysunek", i + 1);
      if (obrotIn !== r.obrot) scene.setValue("obrot", r.obrot);
      if (przewrotIn !== r.przewrot) scene.setValue("przewrot", r.przewrot);
      if (skretIn !== r.skret) scene.setValue("skret", r.skret);
    };
    const yOpis = mb.y + mb.h + fs * 1.5;
    return (
      <SvgStage ref={ref} viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Cztery rysunki tej samej cząsteczki 2-metylobutanu i jej model przestrzenny.">
        <text x={karty[0]!.x + 4} y={karty[0]!.y - fs * 0.6} fontSize={fs} fill={C.muted} fontFamily={FONT}>
          cztery rysunki C₅H₁₂ – kliknij jeden
        </text>
        <SvgPart id="rysunki" anchor={[karty[1]!.x + karty[1]!.w - 22, karty[1]!.y + 22]}>
          {karty.map((k, i) => {
            const wyb = rysunek === i + 1;
            return (
              <g
                key={i}
                role="button"
                tabIndex={0}
                aria-label={`rysunek ${i + 1}`}
                aria-pressed={wyb}
                style={{ cursor: "pointer" }}
                onClick={(e) => {
                  e.stopPropagation();
                  wybierz(i);
                }}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    wybierz(i);
                  }
                }}
              >
                <rect x={k.x} y={k.y} width={k.w} height={k.h} rx={14} fill={wyb ? "rgba(200,242,87,0.08)" : C.panel} stroke={wyb ? C.accent : C.line} strokeWidth={wyb ? 2.2 : 1.2} />
                <text x={k.x + fs * 0.6} y={k.y + fs * 1.15} fontSize={fs * 0.9} fontWeight={700} fill={wyb ? C.accent : C.muted} fontFamily={FONT}>
                  ({i + 1})
                </text>
                <Czast cz={cz} m={m3} pAlt={RYSUNKI[i]!.p} box={{ x: k.x + 6, y: k.y + fs * 1.1, w: k.w - 12, h: k.h - fs * (lancuch ? 2.5 : 1.5) }} wagi={[0, 0, 1, 0]} obrot={0} przewrot={0} lancuch={lancuch} ukryte={false} fs={fs * 0.78} czesci={false} />
                {lancuch && (
                  <text x={k.x + k.w / 2} y={k.y + k.h - fs * 0.6} textAnchor="middle" fontSize={fs * 0.9} fontWeight={650} fill={C.accent} fontFamily={FONT}>
                    2-metylobutan
                  </text>
                )}
              </g>
            );
          })}
        </SvgPart>
        <SvgPart id="model-3d" anchor={[mb.x + mb.w - 24, mb.y + 24]}>
          <rect x={mb.x} y={mb.y} width={mb.w} height={mb.h} rx={16} fill={C.panel} stroke={C.line} />
          <text x={mb.x + 12} y={mb.y + fs * 1.25} fontSize={fs} fill={C.muted} fontFamily={FONT}>
            model 3D do rysunku ({rysunek})
          </text>
        </SvgPart>
        <Czast cz={cz} m={m3} box={{ x: mb.x + 10, y: mb.y + fs * 1.5, w: mb.w - 20, h: mb.h - fs * 1.8 }} wagi={[1, 0, 0, 0]} obrot={obrot} przewrot={przewrot} lancuch={lancuch} ukryte={false} fs={fs} sfera />
        <SvgPart id="opis-zapisu">
          <text x={mb.x + 4} y={yOpis} fontSize={fs} fill={C.text} fontFamily={FONT}>
            {skretIn !== 0 ? "koniec łańcucha obrócony wokół wiązania C2–C3" : przewrotIn !== 0 ? "model przewrócony – dół stał się górą" : Math.abs(obrotIn - 180) < 1 ? "model widziany tak, jak na rysunku (1)" : obrotIn === 0 ? "ten sam model widziany z drugiej strony" : "obracasz cały model – wiązania zostają te same"}
          </text>
          <text x={mb.x + 4} y={yOpis + fs * 1.4} fontSize={fs} fill={C.muted} fontFamily={FONT}>
            żadne wiązanie nie zostało rozerwane
          </text>
        </SvgPart>
      </SvgStage>
    );
  }

  /* ───────────── widoki: wzory i izomery ───────────── */
  const izo = widok === "izomery";
  const n = grupaIzo.length;
  const naWiersz = wide ? n : Math.min(n, 4);
  const rzedy = izo ? (wide ? 1 : Math.ceil(n / 4)) : 0;
  const hMin = wide ? 92 : 64;
  const area: Box = wide ? { x: 16, y: 16, w: 556, h: izo ? 368 : 488 } : { x: 12, y: 12, w: 536, h: izo ? 232 : 270 };
  const panel = wide ? { x: 596, y: 30, w: 328 } : { x: 16, y: area.y + area.h + 14, w: 528 };
  const big = wide ? 40 : izo ? 32 : 36;
  const dy = wide ? fs * 1.5 : fs * 1.4;
  /** na wąskim ekranie z paskiem miniatur panel ma tylko najważniejsze linie */
  const zwarty = izo && !wide;
  const y1 = panel.y + big * 0.82;
  const yNazwa = y1 + dy * 1.2;
  const yKlasa = yNazwa + dy;
  const yPol = yKlasa + dy * 1.05;
  const yOpis = zwarty ? yKlasa + dy : yPol + dy * 1.15;
  const dolPanelu = yOpis + fs * 0.5 + (zwarty ? 0 : fs * 1.4);
  const pasekY = wide ? 414 : dolPanelu + 8;
  const H = wide ? 520 : izo ? pasekY + rzedy * (hMin + 8) + 4 : dolPanelu + 6;
  const szerMin = wide ? Math.min(150, (908 - (n - 1) * 8) / n) : (536 - (naWiersz - 1) * 8) / naWiersz;
  const pasekX = wide ? 16 + (908 - (n * szerMin + (n - 1) * 8)) / 2 : 12;

  const { C: nC, H: nH, O: nO } = cz.liczba;
  const opis: [string, string] =
    zapis === "model"
      ? [`kulki: ${nC} ${liczbaPoPolsku(nC, ["grafitowa", "grafitowe", "grafitowych"])} (C), ${nH} ${liczbaPoPolsku(nH, ["jasna", "jasne", "jasnych"])} (H)${nO ? `, ${nO} ${liczbaPoPolsku(nO, ["czerwona", "czerwone", "czerwonych"])} (O)` : ""}`, "kąt między wiązaniami: ok. 109,5° – łańcuch to zygzak"]
      : zapis === "strukturalny"
        ? [`kreska = wiązanie; razem ${cz.wiazania.length} ${liczbaPoPolsku(cz.wiazania.length, ["kreska", "kreski", "kresek"])}`, `od każdego C – 4 kreski, od H – 1${nO ? ", od O – 2" : ""}`]
        : zapis === "polstrukturalny"
          ? ["atomy H zwinięte w grupy przy „swoim” atomie", "widać tylko wiązania szkieletu"]
          : ["koniec kreski i załamanie = atom C", nO ? "O i H przy tlenie piszemy jawnie" : "atomów H przy węglu nie rysujemy"];
  const zakryte = !nazwy;
  if (!sumaryczny) opis[0] = zapis === "model" ? "policz kulki każdego koloru" : zapis === "strukturalny" ? "policz kreski przy każdym atomie" : zapis === "szkieletowy" ? "policz końce i załamania – to atomy C" : opis[0];
  const polLinia = cz.pol;
  const fsPol = Math.min(fs * 1.02, (panel.w / Math.max(1, szer(polLinia, 1))) * 0.98);

  return (
    <SvgStage ref={ref} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`${zakryte ? "Izomer" : cz.nazwa}: ${PODPIS[zapis]}.`}>
      <rect x={area.x} y={area.y} width={area.w} height={area.h} rx={16} fill={C.panel} stroke={C.line} />
      <text x={area.x + 14} y={area.y + fs * 1.35} fontSize={fs} fill={C.muted} fontFamily={FONT}>
        {PODPIS[zapis]}
      </text>
      <Czast cz={cz} m={cz.atomy.map((a) => a.m)} box={{ x: area.x + 16, y: area.y + fs * 2.0, w: area.w - 32, h: area.h - fs * 2.6 }} wagi={wagi} obrot={obrot} przewrot={przewrot} lancuch={lancuch} ukryte={ukryte} fs={fs} />

      <SvgPart id="wzor-sumaryczny" anchor={[panel.x + panel.w - 22, panel.y + 4]}>
        <rect x={panel.x} y={panel.y - 6} width={panel.w} height={big + 6} fill="transparent" />
        <Tx x={panel.x} y={y1} s={sumaryczny ? cz.wzor : "C_{?}H_{?}"} size={big} weight={750} color={sumaryczny ? C.text : C.muted} />
        {izo && (
          <text x={panel.x + panel.w} y={y1} textAnchor="end" fontSize={fs} fill={C.muted} fontFamily={FONT}>
            izomer {Math.min(nr, pokaz)} z {pokaz < n ? "?" : n}
          </text>
        )}
      </SvgPart>
      <SvgPart id="nazwa" anchor={[panel.x + panel.w - 22, yNazwa - fs]}>
        <rect x={panel.x} y={yNazwa - fs * 1.1} width={panel.w} height={dy * 2.1} fill="transparent" />
        <text x={panel.x} y={yNazwa} fontSize={fs * 1.2} fontWeight={700} fill={C.accent} fontFamily={FONT}>
          {zakryte ? "jak się nazywa?" : cz.nazwa}
          {!zakryte && cz.inna && (
            <tspan fontSize={fs * 0.9} fontWeight={500} fill={C.muted}>
              {"  "}({cz.inna})
            </tspan>
          )}
        </text>
        <text x={panel.x} y={yKlasa} fontSize={fs} fill={C.text} fontFamily={FONT}>
          {zakryte ? "klasa związku? temperatura wrzenia?" : `${KLASA[cz.klasa]}${cz.tw ? ` · wrze w ok. ${cz.tw} °C` : ""}`}
        </text>
      </SvgPart>
      {sumaryczny && !zakryte && !zwarty && zapis !== "polstrukturalny" && <Tx x={panel.x} y={yPol} s={polLinia} size={fsPol} weight={600} color={C.muted} />}
      <SvgPart id="opis-zapisu" anchor={[panel.x + panel.w - 22, yOpis - fs]}>
        <rect x={panel.x} y={yOpis - fs * 1.1} width={panel.w} height={zwarty ? dy : dy * 2.2} fill="transparent" />
        {lancuch && !zakryte ? (
          <>
            <Tx x={panel.x} y={yOpis} s={cz.rdzen} size={fs} color={C.accent} weight={600} />
            {!zwarty && (
              <text x={panel.x} y={yOpis + fs * 1.4} fontSize={fs} fill={C.muted} fontFamily={FONT}>
                {cz.lokanty.length ? "numery = lokanty atomów C łańcucha" : "tlen dzieli łańcuch węglowy na dwie części"}
              </text>
            )}
          </>
        ) : (
          <>
            <text x={panel.x} y={yOpis} fontSize={fs} fill={C.text} fontFamily={FONT}>
              {opis[0]}
            </text>
            {!zwarty && (
              <text x={panel.x} y={yOpis + fs * 1.4} fontSize={fs} fill={C.muted} fontFamily={FONT}>
                {opis[1]}
              </text>
            )}
          </>
        )}
      </SvgPart>

      {izo && (
        <SvgPart id="izomery" anchor={[pasekX + 18, pasekY + 4]}>
          {grupaIzo.map((id, i) => {
            const kol = wide ? i : i % 4;
            const rz = wide ? 0 : Math.floor(i / 4);
            return (
              <Miniatura
                key={id}
                cz={CZASTECZKI[id]!}
                box={{ x: pasekX + kol * (szerMin + 8), y: pasekY + rz * (hMin + 8), w: szerMin, h: hMin }}
                nr={i + 1}
                wybrana={i + 1 === Math.min(nr, pokaz)}
                zakryta={i + 1 > pokaz}
                fs={fs}
                onClick={() => {
                  if (nrIn !== i + 1) scene.setValue("nr", i + 1);
                }}
              />
            );
          })}
        </SvgPart>
      )}
    </SvgStage>
  );
}
