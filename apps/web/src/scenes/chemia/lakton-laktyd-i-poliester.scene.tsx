// zespół: c4a
/**
 * Hydroksykwas estryfikuje sam ze sobą: lakton, laktyd albo poliester (SVG, bez three.js) – chemia LO kl. 4
 * (rozszerzona), lekcja `hydroksykwasy-laktony-laktydy-i-poliestry`.
 *
 * Ten sam język co `chemia/estryfikacja-kwas-i-alkohol`: od grupy –COOH odchodzi –OH, od grupy –OH alkoholu – atom H,
 * razem tworzą cząsteczkę wody, a tlen grupy –OH łączy się z węglem karbonylowym (nowe wiązanie estrowe – limonka).
 * Warianty (`kwas`):
 *   "gamma"  – kwas 4-hydroksybutanowy: łańcuch zawija się i zamyka pierścień 5-członowy (4 C + 1 O) – γ-butyrolakton,
 *   "delta"  – kwas 5-hydroksypentanowy: pierścień 6-członowy (5 C + 1 O) – δ-walerolakton,
 *   "laktyd" – kwas mlekowy (α): w jednej cząsteczce pierścień miałby 3 atomy (C1, C2, O – czerwony kontur, zbyt
 *              naprężony), więc dwie cząsteczki ułożone „głowa do ogona” estryfikują się podwójnie – pierścień
 *              6-członowy (4 C + 2 O), dwie cząsteczki wody,
 *   "pla"    – trzy cząsteczki kwasu mlekowego łączą się w łańcuch (fragment polilaktydu): 2 wiązania estrowe, 2 H₂O.
 * Etapy (`etap`): 0 – substraty, 1 – zaznaczone, co odejdzie jako woda, i które atomy się połączą, 2 – produkt
 * (przejście płynne; ograniczenie ruchu – od razu). Atomów wodoru przy węglu nie rysujemy (szara kulka = węgiel
 * ze swoimi atomami H), kąty i długości wiązań umowne; atomy pierścienia są ponumerowane.
 *
 * Elementy (`parts`): "czasteczka", "odchodzi", "wiazanie-estrowe", "pierscien", "woda", "opis".
 * Stan (`controls` / `state` / `params`): kwas ("gamma" | "delta" | "laktyd" | "pla", domyślnie "gamma"),
 *   etap (0 | 1 | 2, domyślnie 0).
 */
import { useMemo } from "react";
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { useTween } from "../matematyka/wspolne-2d";
import { Atom, C, FONT, Wiazanie, Wzor, clamp, lerp } from "./svg-wspolne";

type P = [number, number];
interface At {
  id: string;
  el: "C" | "O" | "H";
  a: P; // położenie w substratach
  b: P; // położenie w produktach
  /** odchodzi jako woda */
  odchodzi?: boolean;
  /** węgiel grupy metylowej (mniejszy) */
  metyl?: boolean;
}
type Typ = "stale" | "rozpad" | "nowe-ester" | "nowe-woda";
interface Wi {
  a: string;
  b: string;
  typ: Typ;
  k?: 1 | 2;
}
interface Model {
  at: At[];
  wi: Wi[];
  /** pary atomów, które połączą się w wiązanie estrowe (do łuków w etapie 1) */
  laczy: [string, string][];
  /** atomy pierścienia po kolei (numeracja) i środek pierścienia */
  pierscien?: { ids: string[]; c: P };
  /** środki cząsteczek wody (podpis H₂O) w produktach */
  woda: P[];
  /** naprężony pierścień 3-członowy w jednej cząsteczce (kwas mlekowy) */
  trojkat?: [string, string, string];
}

const BL = 56;
/** dłuższe wiązania w narysowanym pierścieniu – żeby zmieściły się numery atomów */
const BL_P = 70;
const add = (p: P, dx: number, dy: number): P => [p[0] + dx, p[1] + dy];
const polar = (c: P, r: number, deg: number): P => [c[0] + r * Math.cos((deg * Math.PI) / 180), c[1] + r * Math.sin((deg * Math.PI) / 180)];

/** Lakton z hydroksykwasu: pierścień N-członowy (N − 1 atomów C i tlen grupy –OH). */
function lakton(N: number): Model {
  const c: P = [262, 196];
  const R = BL_P / (2 * Math.sin(Math.PI / N));
  const at: At[] = [];
  const wi: Wi[] = [];
  const ids: string[] = [];
  // k = 0 → C1, k = N − 1 → O grupy –OH
  for (let k = 0; k < N; k++) {
    const id = k === N - 1 ? "Oh" : `C${k + 1}`;
    ids.push(id);
    const open: P = [400 - 56 * k, 212 + (k % 2 === 0 ? 0 : -32)];
    at.push({ id, el: k === N - 1 ? "O" : "C", a: open, b: polar(c, R, -k * (360 / N)) });
    if (k > 0) wi.push({ a: ids[k - 1]!, b: id, typ: "stale" });
  }
  const c1 = at[0]!;
  const oh = at[N - 1]!;
  at.push({ id: "Ok", el: "O", a: add(c1.a, 14, -52), b: polar(c1.b, 50, -40) });
  wi.push({ a: "C1", b: "Ok", typ: "stale", k: 2 });
  const W: P = [482, 318];
  at.push({ id: "Oa", el: "O", a: add(c1.a, 48, 26), b: W, odchodzi: true });
  at.push({ id: "Ha", el: "H", a: add(c1.a, 84, 42), b: add(W, 30, 16), odchodzi: true });
  at.push({ id: "Hh", el: "H", a: add(oh.a, -38, -16), b: add(W, -30, 16), odchodzi: true });
  wi.push({ a: "C1", b: "Oa", typ: "rozpad" }, { a: "Oa", b: "Ha", typ: "stale" }, { a: "Oh", b: "Hh", typ: "rozpad" });
  wi.push({ a: "Oh", b: "C1", typ: "nowe-ester" }, { a: "Oa", b: "Hh", typ: "nowe-woda" });
  return { at, wi, laczy: [["Oh", "C1"]], pierscien: { ids, c }, woda: [W] };
}

/** Laktyd: dwie cząsteczki kwasu mlekowego „głowa do ogona” → pierścień 6-członowy (a – z prawej, b – z lewej). */
function laktyd(): Model {
  const c: P = [290, 214];
  const R = BL_P;
  const at: At[] = [];
  const wi: Wi[] = [];
  const rogi: Record<string, number> = { C1a: 60, C2a: 0, Oha: -60, C1b: -120, C2b: 180, Ohb: 120 };
  const off: Record<"a" | "b", number> = { a: 84, b: -84 };
  for (const [id, deg] of Object.entries(rogi)) {
    const b = polar(c, R, deg);
    const m = id.endsWith("a") ? "a" : "b";
    at.push({ id, el: id.startsWith("O") ? "O" : "C", a: add(b, off[m], 0), b });
  }
  const P0 = (id: string) => at.find((x) => x.id === id)!;
  // woda: z –OH kwasu „a” i H grupy alkoholowej „b” (na dole) oraz odwrotnie (u góry)
  const W: Record<"a" | "b", P> = { a: [400, 350], b: [470, 100] };
  for (const m of ["a", "b"] as const) {
    const s = m === "a" ? 1 : -1;
    const inny = m === "a" ? "b" : "a";
    const c1 = P0(`C1${m}`);
    const c2 = P0(`C2${m}`);
    const oh = P0(`Oh${m}`);
    // =O i CH₃ na zewnątrz pierścienia
    const kO = rogi[`C1${m}`]!;
    const kMe = rogi[`C2${m}`]!;
    at.push({ id: `Ok${m}`, el: "O", a: add(polar(c1.b, 48, kO), off[m], 0), b: polar(c1.b, 48, kO) });
    at.push({ id: `Me${m}`, el: "C", metyl: true, a: add(polar(c2.b, 46, kMe), off[m], 0), b: polar(c2.b, 46, kMe) });
    // grupa –OH kwasu i atom H grupy –OH alkoholowej – zwrócone do drugiej cząsteczki
    const oaA = add(c1.a, -36 * s, 30 * s);
    at.push({ id: `Oa${m}`, el: "O", a: oaA, b: W[m], odchodzi: true });
    at.push({ id: `Ha${m}`, el: "H", a: add(oaA, -30 * s, 14 * s), b: add(W[m], 30, 16), odchodzi: true });
    at.push({ id: `Hh${m}`, el: "H", a: add(oh.a, -30 * s, -18 * s), b: add(W[inny], -30, 16), odchodzi: true });
    wi.push(
      { a: `Oh${m}`, b: `C2${m}`, typ: "stale" },
      { a: `C2${m}`, b: `C1${m}`, typ: "stale" },
      { a: `C2${m}`, b: `Me${m}`, typ: "stale" },
      { a: `C1${m}`, b: `Ok${m}`, typ: "stale", k: 2 },
      { a: `C1${m}`, b: `Oa${m}`, typ: "rozpad" },
      { a: `Oa${m}`, b: `Ha${m}`, typ: "stale" },
      { a: `Oh${m}`, b: `Hh${m}`, typ: "rozpad" },
    );
  }
  wi.push({ a: "Oha", b: "C1b", typ: "nowe-ester" }, { a: "Ohb", b: "C1a", typ: "nowe-ester" });
  wi.push({ a: "Oaa", b: "Hhb", typ: "nowe-woda" }, { a: "Oab", b: "Hha", typ: "nowe-woda" });
  return {
    at,
    wi,
    laczy: [
      ["Oha", "C1b"],
      ["Ohb", "C1a"],
    ],
    pierscien: { ids: ["C1a", "C2a", "Oha", "C1b", "C2b", "Ohb"], c },
    woda: [W.a, W.b],
    trojkat: ["C1a", "C2a", "Oha"],
  };
}

/** Fragment polilaktydu: trzy cząsteczki kwasu mlekowego → łańcuch z dwoma wiązaniami estrowymi. */
function pla(): Model {
  const at: At[] = [];
  const wi: Wi[] = [];
  const N = 3;
  const woda: P[] = [];
  const y = 206;
  for (let k = 0; k < N; k++) {
    const x = 50 + k * 180;
    const xp = 100 + k * 132;
    const ostatni = k === N - 1;
    const W: P = [xp + 104, 330];
    const rel = (dx: number, dy: number): [P, P] => [
      [x + dx, y + dy],
      [xp + dx, y + dy],
    ];
    const [oha, ohb] = rel(0, 0);
    const [c2a, c2b] = rel(42, -26);
    const [mea, meb] = rel(42, -74);
    const [c1a, c1b] = rel(84, 0);
    const [oka, okb] = rel(100, -46);
    const [oaa, oab] = rel(104, 44);
    const [haa, hab] = rel(132, 58);
    const [hha, hhb] = rel(-22, -22);
    at.push({ id: `Oh${k}`, el: "O", a: oha, b: ohb });
    at.push({ id: `C2${k}`, el: "C", a: c2a, b: c2b });
    at.push({ id: `Me${k}`, el: "C", metyl: true, a: mea, b: meb });
    at.push({ id: `C1${k}`, el: "C", a: c1a, b: c1b });
    at.push({ id: `Ok${k}`, el: "O", a: oka, b: okb });
    at.push({ id: `Oa${k}`, el: "O", a: oaa, b: ostatni ? oab : W, odchodzi: !ostatni });
    at.push({ id: `Ha${k}`, el: "H", a: haa, b: ostatni ? hab : add(W, 30, 16), odchodzi: !ostatni });
    at.push({ id: `Hh${k}`, el: "H", a: hha, b: hhb, odchodzi: k > 0 });
    if (!ostatni) woda.push(W);
    wi.push(
      { a: `Oh${k}`, b: `C2${k}`, typ: "stale" },
      { a: `C2${k}`, b: `Me${k}`, typ: "stale" },
      { a: `C2${k}`, b: `C1${k}`, typ: "stale" },
      { a: `C1${k}`, b: `Ok${k}`, typ: "stale", k: 2 },
      { a: `C1${k}`, b: `Oa${k}`, typ: ostatni ? "stale" : "rozpad" },
      { a: `Oa${k}`, b: `Ha${k}`, typ: "stale" },
      { a: `Oh${k}`, b: `Hh${k}`, typ: k === 0 ? "stale" : "rozpad" },
    );
    if (k > 0) wi.push({ a: `Oh${k}`, b: `C1${k - 1}`, typ: "nowe-ester" }, { a: `Oa${k - 1}`, b: `Hh${k}`, typ: "nowe-woda" });
  }
  // atom H grupy –OH kolejnej cząsteczki trafia do wody razem z –OH poprzedniej
  for (let k = 1; k < N; k++) at.find((x) => x.id === `Hh${k}`)!.b = add(woda[k - 1]!, -30, 16);
  return { at, wi, laczy: [1, 2].map((k) => [`Oh${k}`, `C1${k - 1}`] as [string, string]), woda };
}

const OPIS: Record<string, { nazwa: string; rownanie: string; produkt: string; wynik: string; etap0: string }> = {
  gamma: {
    nazwa: "kwas 4-hydroksybutanowy (γ)",
    rownanie: "HO–CH2CH2CH2–COOH → lakton + H2O",
    produkt: "γ-butyrolakton C4H6O2",
    wynik: "pierścień 5-członowy: 4 atomy C + 1 atom O",
    etap0: "grupy –OH i –COOH na końcach jednej cząsteczki",
  },
  delta: {
    nazwa: "kwas 5-hydroksypentanowy (δ)",
    rownanie: "HO–(CH2)4–COOH → lakton + H2O",
    produkt: "δ-walerolakton C5H8O2",
    wynik: "pierścień 6-członowy: 5 atomów C + 1 atom O",
    etap0: "grupy –OH i –COOH na końcach jednej cząsteczki",
  },
  laktyd: {
    nazwa: "kwas mlekowy (α) – dwie cząsteczki",
    rownanie: "2 CH3CH(OH)COOH → laktyd + 2H2O",
    produkt: "laktyd C6H8O4",
    wynik: "pierścień 6-członowy: 4 atomy C + 2 atomy O",
    etap0: "w jednej cząsteczce pierścień miałby tylko 3 atomy",
  },
  pla: {
    nazwa: "kwas mlekowy – trzy cząsteczki",
    rownanie: "3 cząsteczki → fragment łańcucha PLA + 2H2O",
    produkt: "fragment polilaktydu (PLA)",
    wynik: "z n cząsteczek: n − 1 wiązań estrowych i n − 1 H₂O",
    etap0: "–OH i –COOH na przeciwnych końcach cząsteczki",
  },
};

export default function LaktonLaktydIPoliester() {
  const scene = useScene();
  const kwasIn = String(useSceneValue("kwas", "gamma"));
  const etap = clamp(Math.round(Number(useSceneValue("etap", 0)) || 0), 0, 2);
  const kwas = OPIS[kwasIn] ? kwasIn : "gamma";
  const [pT] = useTween([etap === 2 ? 1 : 0], 2.6, scene.motion !== 0) as [number];
  const p = clamp(pT ?? 0, 0, 1);

  const m = useMemo(() => (kwas === "delta" ? lakton(6) : kwas === "laktyd" ? laktyd() : kwas === "pla" ? pla() : lakton(5)), [kwas]);
  const ez = p * p * (3 - 2 * p);
  const poz = new Map(m.at.map((a) => [a.id, [lerp(a.a[0], a.b[0], ez), lerp(a.a[1], a.b[1], ez)] as P]));
  const P0 = (id: string) => poz.get(id)!;
  const gotowe = p > 0.96;
  const o = OPIS[kwas]!;

  const kreski = (typ: Typ) =>
    m.wi
      .filter((w) => w.typ === typ)
      .map((w, i) => {
        const [x1, y1] = P0(w.a);
        const [x2, y2] = P0(w.b);
        const op = typ === "rozpad" ? clamp(1 - p * 3, 0, 1) : typ === "stale" ? 1 : clamp((p - 0.7) * 3.4, 0, 1);
        if (op < 0.01) return null;
        const kolor = typ === "nowe-ester" ? C.accent : "rgba(255,255,255,0.62)";
        return (
          <g key={`${typ}${i}`} opacity={op}>
            <Wiazanie x1={x1} y1={y1} x2={x2} y2={y2} krotnosc={w.k ?? 1} color={kolor} width={typ === "nowe-ester" ? 4 : 3} />
          </g>
        );
      });

  const atom = (a: At) => {
    const [x, y] = P0(a.id);
    return <Atom key={a.id} x={x} y={y} el={a.el} r={a.el === "H" ? 11 : a.metyl ? 14 : a.el === "C" ? 17 : 16} podpis={a.el !== "C" || !a.metyl} />;
  };

  const status = etap === 0 ? o.etap0 : etap === 1 ? "odejdzie: –OH z grupy –COOH i H z grupy –OH" : "nowe wiązanie estrowe i woda";
  const opis = `${o.nazwa}. Etap ${etap + 1} z 3: ${status}.${gotowe ? ` ${o.produkt}, ${o.wynik}.` : ""}`;

  return (
    <SvgStage viewBox="0 0 600 600" role="img" aria-label={opis}>
      <text x={14} y={30} fontSize={23} fontWeight={700} fill={C.text} fontFamily={FONT}>
        {o.nazwa}
      </text>
      <text x={14} y={58} fontSize={21} fill={C.muted} fontFamily={FONT}>
        {status}
      </text>

      {/* naprężony pierścień 3-członowy (kwas mlekowy, jedna cząsteczka) */}
      {m.trojkat && etap < 2 && (
        <g pointerEvents="none">
          <path
            d={`M${P0(m.trojkat[0])[0]},${P0(m.trojkat[0])[1]} L${P0(m.trojkat[1])[0]},${P0(m.trojkat[1])[1]} L${P0(m.trojkat[2])[0]},${P0(m.trojkat[2])[1]} Z`}
            fill={C.plus}
            fillOpacity={0.3}
            stroke={C.plus}
            strokeWidth={3.5}
            strokeDasharray="7 5"
          />
        </g>
      )}

      {/* łuki: te atomy się połączą (etap 1) */}
      {etap === 1 &&
        m.laczy.map(([a, b], i) => {
          const [x1, y1] = P0(a);
          const [x2, y2] = P0(b);
          const mx = (x1 + x2) / 2;
          const my = (y1 + y2) / 2;
          const dx = x2 - x1;
          const dy = y2 - y1;
          const L = Math.hypot(dx, dy) || 1;
          // łuk wygina się w dół (w laktydzie górna para – w górę), z dala od innych atomów
          const bow = Math.min(70, L * 0.35) * (kwas === "laktyd" && i === 0 ? -1 : 1);
          const cx = mx;
          const cy = my + bow;
          return <path key={i} d={`M${x1},${y1} Q${cx},${cy} ${x2},${y2}`} fill="none" stroke={C.accent} strokeWidth={2.4} strokeDasharray="7 6" pointerEvents="none" />;
        })}

      <SvgPart id="czasteczka" anchor={[40, 92]}>
        {kreski("stale")}
        {kreski("rozpad")}
        {m.at.filter((a) => !a.odchodzi).map(atom)}
      </SvgPart>

      <SvgPart id="wiazanie-estrowe" anchor={m.laczy[0] ? [(P0(m.laczy[0][0])[0] + P0(m.laczy[0][1])[0]) / 2, (P0(m.laczy[0][0])[1] + P0(m.laczy[0][1])[1]) / 2 + 30] : undefined}>
        {kreski("nowe-ester")}
      </SvgPart>

      <SvgPart id="odchodzi" anchor={[P0(m.at.find((a) => a.odchodzi)!.id)[0] + 26, P0(m.at.find((a) => a.odchodzi)!.id)[1] - 30]}>
        {kreski("nowe-woda")}
        {etap === 1 &&
          m.at
            .filter((a) => a.odchodzi)
            .map((a) => {
              const [x, y] = P0(a.id);
              return <circle key={`r${a.id}`} cx={x} cy={y} r={a.el === "H" ? 18 : 23} fill={C.light} fillOpacity={0.12} stroke={C.light} strokeWidth={2} strokeDasharray="5 4" />;
            })}
        {m.at.filter((a) => a.odchodzi).map(atom)}
      </SvgPart>

      {gotowe && (
        <SvgPart id="woda" anchor={[m.woda[0]![0] + 34, m.woda[0]![1] + 46]}>
          {m.woda.map((w, i) => (
            <Wzor key={i} x={w[0]} y={w[1] + 44} s="H2O" size={21} anchor="middle" color={C.minus} />
          ))}
        </SvgPart>
      )}

      {gotowe && m.pierscien && (
        <SvgPart id="pierscien" anchor={[m.pierscien.c[0], m.pierscien.c[1] + 8]}>
          {m.pierscien.ids.map((id, i) => {
            const [x, y] = P0(id);
            const [cx, cy] = m.pierscien!.c;
            const d = Math.hypot(x - cx, y - cy) || 1;
            const k = (d - 28) / d;
            return (
              <text key={id} x={cx + (x - cx) * k} y={cy + (y - cy) * k + 7} textAnchor="middle" fontSize={18} fontWeight={700} fill={C.accent} fontFamily={FONT}>
                {i + 1}
              </text>
            );
          })}
        </SvgPart>
      )}

      {/* opis */}
      <SvgPart id="opis" anchor={[574, 430]}>
        <rect x={8} y={404} width={584} height={192} rx={12} fill={C.panel} stroke={C.line} strokeWidth={1.2} />
        <Wzor x={22} y={440} s={o.rownanie} size={22} color={gotowe ? C.text : C.muted} />
        <Wzor x={22} y={476} s={gotowe ? o.produkt : "produkt: ?"} size={22} color={gotowe ? C.accent : C.dim} weight={gotowe ? 700 : 500} />
        <text x={22} y={508} fontSize={21} fill={gotowe ? C.accent : C.dim} fontFamily={FONT}>
          {gotowe ? o.wynik : ""}
        </text>
        <text x={22} y={546} fontSize={21} fill={C.muted} fontFamily={FONT}>
          {kwas === "laktyd" && etap < 2
            ? "3 atomy w pierścieniu: kąty 60° – zbyt naprężony"
            : kwas === "pla"
              ? "wiązania estrowe w łańcuchu, nie w pierścieniu"
              : "pierścienie 5- i 6-członowe są prawie bez naprężeń"}
        </text>
        <text x={22} y={580} fontSize={20} fill={C.dim} fontFamily={FONT}>
          szara kulka = atom C razem z jego atomami H
        </text>
      </SvgPart>
    </SvgStage>
  );
}
