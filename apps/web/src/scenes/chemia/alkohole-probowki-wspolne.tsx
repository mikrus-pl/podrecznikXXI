/**
 * Pracownia probówek – wspólny rysunek dla scen zespołu C3b (chemia LO kl. III, zakres rozszerzony), BEZ three.js:
 * `utlenianie-alkoholi-i-fenol` (alkohole i fenol) i `benzen-odroznianie-weglowodorow` (heksan, heks-1-en, benzen,
 * toluen). Jeden odczynnik naraz trafia do rzędu 3–4 probówek; każda probówka ma stan „przed” i „po” (warstwy cieczy,
 * osad, papierek wskaźnikowy u wylotu, drucik miedziany), a przejście jest płynne (`p` 0–1). Pod probówką krótka
 * obserwacja, niżej opis wybranej probówki (produkt, równanie, wyjaśnienie).
 *
 * Barwy (te same w obu scenach): K₂Cr₂O₇/H⁺ pomarańczowy → Cr³⁺ zielony; KMnO₄/H⁺ fioletowy → Mn²⁺ prawie
 * bezbarwny; woda bromowa / brom pomarańczowobrunatny; FeCl₃ żółty, z fenolem fioletowy; świeży Cu(OH)₂ niebieski
 * osad, z alkoholem wielowodorotlenowym szafirowy roztwór; CuO czarny → Cu ceglastoczerwona; 2,4,6-tribromofenol
 * biały osad; papierek uniwersalny w HBr czerwony.
 */
import { useId, type ReactElement } from "react";
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { C, FONT, Guzik, clamp, lerp, mieszajKolor, usePlay } from "./svg-wspolne";
import { napisGuzika } from "../biologia/kosc-laboratorium-wspolne";
import { Tx } from "./wieza-destylacyjna-i-spalanie-wspolne";

/** kolor cieczy / osadu: #rrggbb + krycie */
export interface Kol {
  c: string;
  a: number;
}
export const K = {
  woda: { c: "#a7c4ff", a: 0.16 },
  organiczna: { c: "#e9e3c8", a: 0.14 },
  dichromian: { c: "#f08a24", a: 0.85 },
  chrom3: { c: "#2f9a56", a: 0.8 },
  manganian: { c: "#8e3fc7", a: 0.88 },
  mangan2: { c: "#f4c9d8", a: 0.16 },
  brom: { c: "#d9772b", a: 0.82 },
  bromSlaby: { c: "#f3c08a", a: 0.14 },
  fecl3: { c: "#f0cc48", a: 0.72 },
  fiolet: { c: "#6a2a96", a: 0.9 },
  cuoh2: { c: "#58a6ea", a: 0.95 },
  szafir: { c: "#1f4fd6", a: 0.82 },
  emulsja: { c: "#e6e6ee", a: 0.42 },
  bialy: { c: "#f2f2f4", a: 0.95 },
} satisfies Record<string, Kol>;

export const PAPIER = { neutralny: "#c9c46a", czerwony: "#e0484a" };
export const DRUT = { cuo: "#202024", cu: "#c8643c" };

export interface Warstwa {
  /** od / do – ułamek wysokości probówki od dna */
  od: number;
  do: number;
  kol: Kol;
}
export interface Stan {
  warstwy: Warstwa[];
  osad?: Kol | null;
  papier?: string | null;
  drut?: string | null;
}
export interface Wynik {
  przed: Stan;
  po: Stan;
  /** krótka obserwacja pod probówką (1–2 linijki) */
  obs: string[];
  /** czy zaszła widoczna zmiana (kolor obserwacji) */
  zmiana: boolean;
  /** opis wybranej probówki: nagłówek, równanie lub schemat (zapis `Tx`), wyjaśnienie */
  tytul: string;
  rownanie?: string;
  opis: string;
}
export interface Substancja {
  id: string;
  /** nazwa nad probówką (1–2 linijki) */
  nazwa: string[];
  /** dodatkowy podpis (np. rzędowość) */
  znacznik?: string;
  /** pełna nazwa w opisie wybranej probówki (domyślnie linijki nazwy złączone spacją) */
  pelna?: string;
}

const mix = (a: Kol, b: Kol, t: number): Kol => ({ c: mieszajKolor(a.c, b.c, t), a: lerp(a.a, b.a, t) });

function Probowka({ x, top, w, h, przed, po, p, wybrana, onClick, klip }: { x: number; top: number; w: number; h: number; przed: Stan; po: Stan; p: number; wybrana: boolean; onClick: () => void; klip: string }) {
  const r = w / 2;
  const x0 = x - r;
  const dno = top + h;
  const obrys = `M${x0},${top} L${x0},${dno - r} A${r},${r} 0 0 0 ${x0 + w},${dno - r} L${x0 + w},${top}`;
  const ciecz: ReactElement[] = przed.warstwy.map((wa, i) => {
    const wb = po.warstwy[i] ?? wa;
    const od = lerp(wa.od, wb.od, p);
    const d = lerp(wa.do, wb.do, p);
    const k = mix(wa.kol, wb.kol, p);
    const y1 = dno - d * h;
    const y0 = dno - od * h;
    return <rect key={i} x={x0 - 2} y={y1} width={w + 4} height={Math.max(0, y0 - y1)} fill={k.c} fillOpacity={k.a} />;
  });
  const granice = przed.warstwy.slice(1).map((wa, i) => {
    const wb = po.warstwy[i + 1] ?? wa;
    const y = dno - lerp(wa.od, wb.od, p) * h;
    return <line key={i} x1={x0} y1={y} x2={x0 + w} y2={y} stroke="rgba(255,255,255,0.35)" strokeWidth={1.4} />;
  });
  const powierzchnia = (() => {
    const wa = przed.warstwy[przed.warstwy.length - 1];
    const wb = po.warstwy[po.warstwy.length - 1] ?? wa;
    if (!wa || !wb) return null;
    const y = dno - lerp(wa.do, wb.do, p) * h;
    return <line x1={x0} y1={y} x2={x0 + w} y2={y} stroke="rgba(255,255,255,0.5)" strokeWidth={1.6} />;
  })();
  const osA = przed.osad ? przed.osad.a : 0;
  const osB = po.osad ? po.osad.a : 0;
  const osK = po.osad ?? przed.osad;
  const osadA = lerp(osA, osB, p);
  const papK = przed.papier && po.papier ? mieszajKolor(przed.papier, po.papier, p) : po.papier ?? przed.papier;
  const drK = przed.drut && po.drut ? mieszajKolor(przed.drut, po.drut, p) : po.drut ?? przed.drut;
  const drutY = top + h * 0.28;
  return (
    <g
      role="button"
      tabIndex={0}
      style={{ cursor: "pointer" }}
      onClick={(e) => {
        e.stopPropagation();
        onClick();
      }}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onClick();
        }
      }}
    >
      <rect x={x0 - 16} y={top - 40} width={w + 32} height={h + 52} fill="transparent" />
      <clipPath id={klip}>
        <path d={`${obrys} Z`} />
      </clipPath>
      <g clipPath={`url(#${klip})`}>
        {ciecz}
        {granice}
        {powierzchnia}
        {osK && osadA > 0.01 && (
          <g opacity={osadA}>
            <rect x={x0 - 2} y={dno - h * 0.17} width={w + 4} height={h * 0.17} fill={osK.c} fillOpacity={0.85} />
            {[0.2, 0.45, 0.7, 0.32, 0.6, 0.85].map((fx, i) => (
              <circle key={i} cx={x0 + w * fx} cy={dno - h * (0.17 + (i % 3) * 0.02)} r={2.6} fill={osK.c} />
            ))}
          </g>
        )}
      </g>
      {drK && (
        <g>
          <line x1={x} y1={top - 34} x2={x} y2={drutY - 14} stroke="#8a8da3" strokeWidth={2.4} />
          <path d={`M${x},${drutY - 14} q -11,6 0,12 q 11,6 0,12 q -11,6 0,12`} fill="none" stroke={drK} strokeWidth={5} strokeLinecap="round" />
          <path d={`M${x},${drutY - 14} q -11,6 0,12 q 11,6 0,12 q -11,6 0,12`} fill="none" stroke="rgba(255,255,255,0.35)" strokeWidth={1} />
        </g>
      )}
      {papK && <rect x={x - 9} y={top - 40} width={18} height={28} rx={3} fill={papK} stroke="rgba(255,255,255,0.4)" strokeWidth={1} />}
      <path d={obrys} fill="none" stroke={wybrana ? C.accent : "rgba(220,230,255,0.6)"} strokeWidth={wybrana ? 3.4 : 2.2} strokeLinejoin="round" />
      <line x1={x0 - 5} y1={top} x2={x0 + w + 5} y2={top} stroke={wybrana ? C.accent : "rgba(220,230,255,0.6)"} strokeWidth={wybrana ? 3.4 : 2.2} strokeLinecap="round" />
    </g>
  );
}

/**
 * Cała plansza pracowni. `wynik(sub, odczynnik)` daje stan przed / po i opisy. Klucze stanu: `dodano` (false –
 * stan „po” od razu, bez animacji; ustawiają go kroki), `probowka` (wybrana, 1…n; 0 – żadna; kliknięcie probówki
 * ustawia ją przez `setValue`, więc w YAML-u najlepiej jako kontrolka `choice`). Odczynnik wybiera scena.
 */
export function Pracownia({
  naglowek,
  substancje,
  odczynnik,
  wynik,
  start,
  podpisGuzika = "Dodaj odczynnik",
}: {
  naglowek: string;
  substancje: Substancja[];
  odczynnik: string;
  wynik: (s: string, o: string) => Wynik;
  start: string;
  podpisGuzika?: string;
}) {
  const scene = useScene();
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
  const dodano = !!useSceneValue("dodano", false);
  const wybIn = Math.round(Number(useSceneValue("probowka", 0)));
  const anim = scene.motion > 0;
  const T = 1.4;
  const play = usePlay(`${odczynnik}|${dodano}|${scene.step}|${start}`, T, anim);
  const p = play.faza === "idle" ? (dodano ? 1 : 0) : clamp(play.t / T, 0, 1);
  const pokazPo = p > 0.5;

  const n = substancje.length;
  const kol = 600 / n;
  const w = n > 3 ? 54 : 60;
  const top = 180;
  const h = 184;
  const wyb = clamp(wybIn, 0, n);
  const wyniki = substancje.map((s) => wynik(s.id, odczynnik));
  const wybrany = wyb > 0 ? wyniki[wyb - 1]! : null;
  const fsNazwa = n > 3 ? 22 : 23;
  const fsObs = n > 3 ? 21 : 24;

  const etykieta = play.faza === "idle" && dodano ? "Od nowa" : napisGuzika(play.faza, podpisGuzika, "Od nowa");
  // „Od nowa” odtwarza przejście od stanu „przed” – bez zmiany klucza `dodano` (ten ustawiają kroki przewodnika)
  const klikGuzik = () => play.toggle();

  return (
    <SvgStage viewBox="0 0 600 620" role="img" aria-label={`${naglowek}. ${wyniki.map((r, i) => `${substancje[i]!.nazwa.join(" ")}: ${pokazPo ? r.obs.join(" ") : "przed dodaniem"}`).join("; ")}.`}>
      <Tx x={300} y={40} s={naglowek} size={25} anchor="middle" weight={700} />
      <SvgPart id="probowki" anchor={[24, top + h / 2]}>
        {substancje.map((s, i) => {
          const x = kol * (i + 0.5);
          const r = wyniki[i]!;
          return (
            <g key={s.id}>
              {s.nazwa.map((l, j) => (
                <text key={j} x={x} y={78 + j * 26} textAnchor="middle" fontSize={fsNazwa} fontWeight={650} fill={wyb === i + 1 ? C.accent : C.text} fontFamily={FONT}>
                  {l}
                </text>
              ))}
              {s.znacznik && (
                <text x={x} y={78 + s.nazwa.length * 26} textAnchor="middle" fontSize={20} fill={C.muted} fontFamily={FONT}>
                  {s.znacznik}
                </text>
              )}
              <Probowka
                x={x}
                top={top}
                w={w}
                h={h}
                przed={r.przed}
                po={r.po}
                p={p}
                wybrana={wyb === i + 1}
                onClick={() => scene.setValue("probowka", wyb === i + 1 ? 0 : i + 1)}
                klip={`pr-${uid}-${i}`}
              />
            </g>
          );
        })}
      </SvgPart>
      <SvgPart id="obserwacje" anchor={[24, top + h + 44]}>
        {substancje.map((s, i) => {
          const x = kol * (i + 0.5);
          const r = wyniki[i]!;
          return (
            <g key={s.id} opacity={pokazPo ? 1 : 0.0}>
              {r.obs.map((l, j) => (
                <text key={j} x={x} y={top + h + 38 + j * 27} textAnchor="middle" fontSize={fsObs} fontWeight={j === 0 ? 700 : 500} fill={j === 0 ? (r.zmiana ? C.accent : C.muted) : C.muted} fontFamily={FONT}>
                  {l}
                </text>
              ))}
            </g>
          );
        })}
      </SvgPart>
      <SvgPart id="opis" anchor={[578, 470]}>
        {wybrany && pokazPo ? (
          <g>
            <text x={24} y={472} fontSize={24} fontWeight={700} fill={C.text} fontFamily={FONT}>
              {substancje[wyb - 1]!.pelna ?? substancje[wyb - 1]!.nazwa.join(" ")}: {wybrany.tytul}
            </text>
            {wybrany.rownanie && <Tx x={24} y={508} s={wybrany.rownanie} size={23} weight={600} color={C.text} />}
            <text x={24} y={wybrany.rownanie ? 542 : 508} fontSize={22} fill={C.muted} fontFamily={FONT}>
              {wybrany.opis}
            </text>
          </g>
        ) : (
          <text x={24} y={490} fontSize={22} fill={C.dim} fontFamily={FONT}>
            {pokazPo ? "kliknij probówkę – szczegóły reakcji" : "przed dodaniem odczynnika"}
          </text>
        )}
      </SvgPart>
      <Guzik x={24} y={562} w={250} h={48} label={etykieta} onClick={klikGuzik} fs={21} />
    </SvgStage>
  );
}
