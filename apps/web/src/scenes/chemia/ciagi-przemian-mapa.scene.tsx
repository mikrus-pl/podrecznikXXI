// zespół: c4a
/**
 * Mapa przemian chemii organicznej (SVG, bez three.js) – chemia LO kl. 4 (rozszerzona), lekcja
 * `ciagi-przemian-chemii-organicznej`.
 *
 * Prostokąty to klasy związków, strzałki – reakcje z lekcji (warunki nad strzałką w panelu na dole). Układ jest
 * płaski i bez przecięć strzałek: od góry alkan, halogenoalkan i alken, w środku alkohol, keton i alkin, niżej
 * aldehyd, kwas karboksylowy, ester i sól, z prawej gałąź aromatyczna (karbid → alkin → benzen → toluen → kwas).
 * Dwa tryby (`ciag`):
 *   "mapa" – klik w klasę (`wezel`) podświetla strzałki, które z niej wychodzą, i klasy, do których prowadzą;
 *            panel wypisuje warunki każdej reakcji („dokąd i jak”).
 *   "1" | "2" | "3" – ciągi z przykładów lekcji: 1 – karbid → etyn → etanal → (kwas octowy + etanol) → octan etylu,
 *            2 – benzen → toluen → kwas benzoesowy → benzoesan metylu → benzoesan sodu → kwas benzoesowy,
 *            3 – propan → 2-bromopropan → propan-2-ol → propanon. W klasach ciągu zamiast nazwy klasy stoi wzór
 *            związku, strzałki są ponumerowane, panel wypisuje etapy; `etap` (0 – cały ciąg, k – etap k)
 *            wyróżnia jeden etap, przycisk „Etap k →” w panelu przechodzi do kolejnego.
 *
 * Elementy (`parts`): "mapa" (klasy), "strzalki", "warunki" (panel). Klik w klasę nie zaznacza elementu, tylko ją wybiera.
 * Stan (`controls` / `state` / `params`): ciag ("mapa" | "1" | "2" | "3", domyślnie "mapa"),
 *   wezel (klasa wybrana na mapie: "alkan" | "halogenoalkan" | "alken" | "alkin" | "karbid" | "alkohol" | "aldehyd" |
 *          "keton" | "kwas" | "ester" | "sol" | "benzen" | "toluen"; domyślnie brak),
 *   etap (0 – cały ciąg; 1, 2, … – wyróżniony etap; domyślnie 0).
 */
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { Guzik } from "../biologia/kosc-laboratorium-wspolne";
import { C, FONT, Wzor } from "./svg-wspolne";

const W = 600;
const H = 640;
const NW = 172;
const NH = 40;
const KOL = [98, 300, 502];
const RZ = [30, 102, 174, 246, 318, 390];

interface Wezel {
  nazwa: string;
  /** zapis do `Wzor` (z indeksami), gdy nazwa ma wzór */
  wzor?: boolean;
  k: number;
  r: number;
}
const WEZLY: Record<string, Wezel> = {
  alkan: { nazwa: "alkan", k: 0, r: 0 },
  halogenoalkan: { nazwa: "halogenoalkan", k: 0, r: 1 },
  alken: { nazwa: "alken", k: 1, r: 1 },
  karbid: { nazwa: "karbid CaC2", wzor: true, k: 2, r: 1 },
  alkohol: { nazwa: "alkohol", k: 0, r: 2 },
  keton: { nazwa: "keton", k: 1, r: 2 },
  alkin: { nazwa: "alkin", k: 2, r: 2 },
  aldehyd: { nazwa: "aldehyd", k: 1, r: 3 },
  benzen: { nazwa: "benzen", k: 2, r: 3 },
  ester: { nazwa: "ester", k: 0, r: 4 },
  kwas: { nazwa: "kwas –COOH", k: 1, r: 4 },
  toluen: { nazwa: "toluen", k: 2, r: 4 },
  sol: { nazwa: "sól kwasu", k: 1, r: 5 },
};
const srodek = (id: string): [number, number] => [KOL[WEZLY[id]!.k]!, RZ[WEZLY[id]!.r]!];

interface Krawedz {
  z: string;
  do: string;
  /** warunki do panelu (zapis `Wzor`) */
  w: string;
  /** przesunięcie strzałki w bok (pary strzałek w obie strony) */
  bok?: number;
}
const K: Record<string, Krawedz> = {
  e1: { z: "alkan", do: "halogenoalkan", w: "X2, hν – substytucja rodnikowa" },
  e2: { z: "halogenoalkan", do: "alkohol", w: "NaOH(aq), T – substytucja" },
  e3: { z: "halogenoalkan", do: "alken", w: "KOH/etanol, T – eliminacja HX", bok: 6 },
  e4: { z: "alken", do: "halogenoalkan", w: "HX – addycja", bok: 6 },
  e5: { z: "alken", do: "alkan", w: "H2, Ni – addycja wodoru" },
  e6: { z: "alken", do: "alkohol", w: "H2O, H⁺ – addycja wg Markownikowa", bok: 6 },
  e7: { z: "alkohol", do: "alken", w: "Al2O3, T – eliminacja wody", bok: 6 },
  e8: { z: "alkohol", do: "keton", w: "CuO, T – alkohol II-rzędowy", bok: 6 },
  e9: { z: "keton", do: "alkohol", w: "H2, Ni – redukcja", bok: 6 },
  e10: { z: "alkohol", do: "aldehyd", w: "CuO, T – alkohol I-rzędowy", bok: 6 },
  e11: { z: "aldehyd", do: "alkohol", w: "H2, Ni – redukcja", bok: 6 },
  e12: { z: "alkohol", do: "kwas", w: "KMnO4, H⁺, T – alkohol I-rzędowy" },
  e13: { z: "aldehyd", do: "kwas", w: "O2, kat. lub KMnO4, H⁺" },
  e14: { z: "alkin", do: "alken", w: "H2, kat. – addycja" },
  e15: { z: "alkin", do: "aldehyd", w: "H2O, HgSO4, H2SO4 – tylko etyn" },
  e16: { z: "alkin", do: "keton", w: "H2O, HgSO4, H2SO4 – inne alkiny" },
  e17: { z: "karbid", do: "alkin", w: "H2O" },
  e18: { z: "alkin", do: "benzen", w: "C, T – trimeryzacja etynu" },
  e19: { z: "benzen", do: "toluen", w: "CH3Cl, AlCl3" },
  e20: { z: "toluen", do: "kwas", w: "KMnO4, H⁺, T" },
  e21: { z: "kwas", do: "ester", w: "+ alkohol, stęż. H2SO4, T", bok: 6 },
  e22: { z: "alkohol", do: "ester", w: "+ kwas, stęż. H2SO4, T" },
  e23: { z: "ester", do: "kwas", w: "H2O, H⁺, T – hydroliza", bok: 6 },
  e24: { z: "ester", do: "sol", w: "NaOH(aq), T – zmydlanie" },
  e25: { z: "kwas", do: "sol", w: "NaOH – zobojętnianie", bok: 6 },
  e26: { z: "sol", do: "kwas", w: "HCl – wypieranie słabszego kwasu", bok: 6 },
};

interface Ciag {
  tytul: string;
  /** wzory związków w klasach ciągu */
  wzory: Record<string, string>;
  etapy: { k: string[]; opis: string }[];
}
const CIAGI: Record<string, Ciag> = {
  "1": {
    tytul: "Ciąg 1: karbid → octan etylu",
    wzory: { karbid: "CaC2", alkin: "C2H2", aldehyd: "CH3CHO", kwas: "CH3COOH", alkohol: "C2H5OH", ester: "CH3COOC2H5" },
    etapy: [
      { k: ["e17"], opis: "CaC2 → C2H2 · H2O" },
      { k: ["e15"], opis: "C2H2 → CH3CHO · H2O, HgSO4, H2SO4" },
      { k: ["e13"], opis: "CH3CHO → CH3COOH · O2, kat., T" },
      { k: ["e11"], opis: "CH3CHO → C2H5OH · H2, Ni, T, p" },
      { k: ["e21", "e22"], opis: "kwas + alkohol → ester · stęż. H2SO4, T" },
    ],
  },
  "2": {
    tytul: "Ciąg 2: benzen → kwas benzoesowy",
    wzory: { benzen: "C6H6", toluen: "C6H5CH3", kwas: "C6H5COOH", ester: "C6H5COOCH3", sol: "C6H5COONa" },
    etapy: [
      { k: ["e19"], opis: "C6H6 → C6H5CH3 · CH3Cl, AlCl3" },
      { k: ["e20"], opis: "C6H5CH3 → C6H5COOH · KMnO4, H⁺, T" },
      { k: ["e21"], opis: "C6H5COOH → C6H5COOCH3 · CH3OH, H2SO4" },
      { k: ["e24"], opis: "C6H5COOCH3 → C6H5COONa · NaOH, T" },
      { k: ["e26"], opis: "C6H5COONa → C6H5COOH · HCl" },
    ],
  },
  "3": {
    tytul: "Ciąg 3: propan → propanon",
    wzory: { alkan: "C3H8", halogenoalkan: "CH3CHBrCH3", alkohol: "CH3CH(OH)CH3", keton: "CH3COCH3" },
    etapy: [
      { k: ["e1"], opis: "C3H8 → CH3CHBrCH3 · Br2, hν" },
      { k: ["e2"], opis: "CH3CHBrCH3 → CH3CH(OH)CH3 · NaOH(aq), T" },
      { k: ["e8"], opis: "CH3CH(OH)CH3 → CH3COCH3 · CuO, T" },
    ],
  },
};

/** Odcinek między brzegami prostokątów dwóch klas (z przesunięciem w bok dla par strzałek). */
function odcinek(e: Krawedz) {
  const [x1, y1] = srodek(e.z);
  const [x2, y2] = srodek(e.do);
  const dx = x2 - x1;
  const dy = y2 - y1;
  const L = Math.hypot(dx, dy) || 1;
  const t = Math.min(dx ? (NW / 2 + 4) / Math.abs(dx) : Infinity, dy ? (NH / 2 + 4) / Math.abs(dy) : Infinity);
  // przesunięcie w bok: zawsze w prawo względem kierunku strzałki – para strzałek A→B i B→A rozchodzi się
  const nx = (-dy / L) * (e.bok ?? 0);
  const ny = (dx / L) * (e.bok ?? 0);
  return { ax: x1 + dx * t + nx, ay: y1 + dy * t + ny, bx: x2 - dx * t + nx, by: y2 - dy * t + ny, ux: dx / L, uy: dy / L };
}

function Strzalka({ e, kolor, gr, op }: { e: Krawedz; kolor: string; gr: number; op: number }) {
  const o = odcinek(e);
  const g = 9 + gr * 1.5;
  const bx = o.bx - o.ux * g * 0.6;
  const by = o.by - o.uy * g * 0.6;
  return (
    <g opacity={op}>
      <line x1={o.ax} y1={o.ay} x2={bx} y2={by} stroke={kolor} strokeWidth={gr} strokeLinecap="round" />
      <path d={`M${o.bx},${o.by} L${o.bx - o.ux * g - o.uy * g * 0.5},${o.by - o.uy * g + o.ux * g * 0.5} L${o.bx - o.ux * g + o.uy * g * 0.5},${o.by - o.uy * g - o.ux * g * 0.5} Z`} fill={kolor} />
    </g>
  );
}

export default function CiagiPrzemianMapa() {
  const scene = useScene();
  const ciagIn = String(useSceneValue("ciag", "mapa"));
  const wezelIn = String(useSceneValue("wezel", ""));
  const etapIn = Math.round(Number(useSceneValue("etap", 0)) || 0);

  const ciag = CIAGI[ciagIn] ? CIAGI[ciagIn]! : null;
  const wezel = !ciag && WEZLY[wezelIn] ? wezelIn : "";
  const etap = ciag ? Math.max(0, Math.min(ciag.etapy.length, etapIn)) : 0;

  // co jest wyróżnione
  const wyjscia = wezel ? Object.entries(K).filter(([, e]) => e.z === wezel) : [];
  const celeMapy = new Set(wyjscia.map(([, e]) => e.do));
  const wCiagu = new Map<string, number>(); // krawędź → numer etapu
  ciag?.etapy.forEach((s, i) => s.k.forEach((k) => wCiagu.set(k, i + 1)));
  const wezlyCiagu = new Set<string>(ciag ? Object.keys(ciag.wzory) : []);
  const biezace = new Set<string>();
  if (ciag && etap > 0) ciag.etapy[etap - 1]!.k.forEach((k) => (biezace.add(K[k]!.z), biezace.add(K[k]!.do)));

  const wybierz = (id: string) => {
    if (ciag) {
      scene.setValue("ciag", "mapa");
      scene.setValue("wezel", id);
      return;
    }
    scene.setValue("wezel", wezel === id ? "" : id);
  };
  const dalej = () => {
    if (!ciag) return;
    scene.setValue("etap", etap >= ciag.etapy.length ? 1 : etap + 1);
  };

  const opis = ciag
    ? `${ciag.tytul}. ${etap ? `Etap ${etap}: ${ciag.etapy[etap - 1]!.opis}` : `Liczba etapów: ${ciag.etapy.length}`}.`
    : wezel
      ? `Z klasy ${WEZLY[wezel]!.nazwa} prowadzi ${wyjscia.length} strzałek: ${wyjscia.map(([, e]) => `${WEZLY[e.do]!.nazwa} (${e.w})`).join("; ")}.`
      : "Mapa przemian: kliknij klasę związków.";

  return (
    <SvgStage viewBox={`0 0 ${W} ${H}`} role="img" aria-label={opis}>
      {/* strzałki */}
      <SvgPart id="strzalki" anchor={[200, 140]}>
        {Object.entries(K).map(([id, e]) => {
          let kolor = "rgba(255,255,255,0.34)";
          let gr = 2;
          let op = 1;
          if (wezel) {
            if (e.z === wezel) {
              kolor = C.accent;
              gr = 3.2;
            } else op = 0.35;
          } else if (ciag) {
            const n = wCiagu.get(id);
            if (n) {
              kolor = C.accent;
              gr = 3.2;
              op = etap === 0 || etap === n ? 1 : 0.4;
            } else op = 0.22;
          }
          return <Strzalka key={id} e={e} kolor={kolor} gr={gr} op={op} />;
        })}
        {/* numery etapów ciągu */}
        {ciag &&
          [...wCiagu.entries()].map(([id, n]) => {
            const o = odcinek(K[id]!);
            const mx = (o.ax + o.bx) / 2 - o.uy * 18;
            const my = (o.ay + o.by) / 2 + o.ux * 18;
            const on = etap === 0 || etap === n;
            return (
              <g key={`n${id}`} opacity={on ? 1 : 0.45}>
                <circle cx={mx} cy={my} r={12} fill={C.ink} stroke={C.accent} strokeWidth={1.8} />
                <text x={mx} y={my + 6} textAnchor="middle" fontSize={17} fontWeight={700} fill={C.accent} fontFamily={FONT}>
                  {n}
                </text>
              </g>
            );
          })}
      </SvgPart>

      {/* klasy */}
      <SvgPart id="mapa" anchor={[KOL[2]! + NW / 2 - 8, RZ[0]!]}>
        {Object.entries(WEZLY).map(([id, n]) => {
          const [x, y] = srodek(id);
          const wybrany = id === wezel;
          const cel = celeMapy.has(id);
          const czlon = wezlyCiagu.has(id);
          const teraz = biezace.has(id);
          const zgas = (ciag && !czlon) || (wezel && !wybrany && !cel);
          const ramka = wybrany || teraz ? C.accent : cel || (czlon && etap === 0) ? C.accent : C.line;
          const wzor = ciag?.wzory[id];
          return (
            <g
              key={id}
              role="button"
              tabIndex={0}
              aria-label={`${n.nazwa.replace("CaC2", "CaC₂")}${wybrany ? " (wybrana)" : ""}`}
              style={{ cursor: "pointer" }}
              opacity={zgas ? 0.4 : 1}
              onClick={(ev) => {
                ev.stopPropagation();
                wybierz(id);
              }}
              onKeyDown={(ev) => {
                if (ev.key === "Enter" || ev.key === " ") {
                  ev.preventDefault();
                  ev.stopPropagation();
                  wybierz(id);
                }
              }}
            >
              <rect
                x={x - NW / 2}
                y={y - NH / 2}
                width={NW}
                height={NH}
                rx={12}
                fill={wybrany || teraz ? "rgba(200,242,87,0.16)" : czlon ? "rgba(200,242,87,0.07)" : "#14132a"}
                stroke={ramka}
                strokeWidth={wybrany || teraz ? 2.6 : cel || czlon ? 1.8 : 1.4}
              />
              {wzor ? (
                <Wzor x={x} y={y + 8} s={wzor} size={23} anchor="middle" color={C.text} />
              ) : n.wzor ? (
                <Wzor x={x} y={y + 8} s={n.nazwa} size={23} anchor="middle" color={C.text} />
              ) : (
                <text x={x} y={y + 8} textAnchor="middle" fontSize={23} fontWeight={600} fill={C.text} fontFamily={FONT}>
                  {n.nazwa}
                </text>
              )}
            </g>
          );
        })}
      </SvgPart>

      {/* panel: warunki */}
      <SvgPart id="warunki" anchor={[W - 22, 432]}>
        <rect x={8} y={422} width={W - 16} height={H - 428} rx={12} fill={C.panel} stroke={C.line} strokeWidth={1.2} />
        {ciag ? (
          <>
            <text x={22} y={452} fontSize={22} fontWeight={700} fill={C.text} fontFamily={FONT}>
              {ciag.tytul}
            </text>
            <text x={22} y={480} fontSize={20} fill={C.muted} fontFamily={FONT}>
              {etap ? `etap ${etap} z ${ciag.etapy.length}` : "cały ciąg"}
            </text>
            <Guzik x={W - 176} y={430} w={160} h={60} label={etap >= ciag.etapy.length ? "Od początku" : `Etap ${etap + 1} →`} onClick={dalej} fs={22} />
            {ciag.etapy.map((s, i) => {
              const on = etap === i + 1;
              return <Wzor key={i} x={22} y={512 + i * 26} s={`${i + 1}. ${s.opis}`} size={21} color={on ? C.accent : etap ? C.muted : C.text} weight={on ? 700 : 500} />;
            })}
          </>
        ) : wezel ? (
          <>
            <text x={22} y={452} fontSize={22} fontWeight={700} fill={C.accent} fontFamily={FONT}>
              {`Z klasy: ${WEZLY[wezel]!.nazwa.replace("karbid CaC2", "karbid CaC₂")}`}
            </text>
            {wyjscia.length === 0 && (
              <text x={22} y={490} fontSize={20} fill={C.muted} fontFamily={FONT}>
                na tej mapie nie wychodzi stąd żadna strzałka
              </text>
            )}
            {wyjscia.map(([id, e], i) => (
              <Wzor key={id} x={22} y={488 + i * 29} s={`→ ${WEZLY[e.do]!.nazwa}: ${e.w}`} size={22} color={C.text} weight={500} />
            ))}
          </>
        ) : (
          <>
            <text x={22} y={456} fontSize={22} fontWeight={700} fill={C.text} fontFamily={FONT}>
              Kliknij klasę związków
            </text>
            <text x={22} y={492} fontSize={20} fill={C.muted} fontFamily={FONT}>
              Strzałki wychodzące z niej zaświecą się,
            </text>
            <text x={22} y={520} fontSize={20} fill={C.muted} fontFamily={FONT}>
              a tu pojawią się warunki każdej reakcji.
            </text>
            <text x={22} y={562} fontSize={20} fill={C.dim} fontFamily={FONT}>
              Ciągi z lekcji: przyciski pod mapą.
            </text>
          </>
        )}
      </SvgPart>
    </SvgStage>
  );
}
