import { useId, useRef, useState, type PointerEvent } from "react";
import { rzut, type Czasteczka } from "./geometria-czasteczek";

const kolor = {
  C: ["#9baac8", "#3e506b", "#101a2e"],
  H: ["#ffffff", "#d6e2f1", "#7286a4"],
  N: ["#bcf7ff", "#35bfff", "#173998"],
  O: ["#ffb2ac", "#ff5368", "#95102d"],
};
const limonka = "#c6ff3d";
const turkus = "#5ae9fd";

interface ModelProps {
  model: Czasteczka;
  plaski?: boolean;
  kadr: [number, number, number];
  pokaz: boolean;
  wybierz: () => void;
  /** W kwasach zaznaczamy atom węgla w grupie –COOH, w aminach wiązania N–C. */
  typ: "kwas" | "amina";
}

export function ModelCzasteczki({ model, plaski, pokaz, wybierz, typ, kadr }: ModelProps) {
  const uid = useId();
  const kwas = typ === "kwas";
  // Widok początkowy oddziela wodory od atomów C w rzucie. Obrót ucznia jest względem tego kadru.
  const [katy, obroc] = useState({ pion: 0, poziom: 0 });
  const chwyt = useRef<{ x: number; y: number; id: number; ruch: boolean } | null>(null);
  const przesun = (e: PointerEvent<SVGGElement>) => {
    const start = chwyt.current;
    if (!start || e.pointerId !== start.id) return;
    const dx = e.clientX - start.x;
    const dy = e.clientY - start.y;
    if (!start.ruch && Math.hypot(dx, dy) < 4) return;
    chwyt.current = { x: e.clientX, y: e.clientY, id: start.id, ruch: true };
    obroc(({ pion, poziom }) => ({ pion: pion - dy / 100, poziom: poziom + dx / 100 }));
  };

  const punkty = model.atomy.map((atom) => plaski ? atom.wzor! : rzut(atom.p, katy.pion + kadr[0], katy.poziom + kadr[1], kadr[2]));
  const x = punkty.map(p => p[0]);
  const y = punkty.map(p => p[1]);
  const minX = Math.min(...x), minY = Math.min(...y);
  const szer = Math.max(...x) - minX;
  const wys = Math.max(...y) - minY;
  const skala = Math.min(kwas ? 84 : 80, 450 / szer, 198 / wys);
  const wegle = model.atomy.flatMap((a, i) => a.symbol === "C" ? [i] : []);
  const przyN = model.wiazania.filter(w => w.a === 0 && wegle.includes(w.b)).map(w => w.b);
  const gesty = !kwas && wegle.length >= 3;
  const atomy = punkty.map(([px, py, z], i) => {
    const { symbol } = model.atomy[i]!;
    const r = symbol === "H" ? (gesty ? 12 : 16) : (gesty ? 20 : 26);
    return {
      i, symbol, r, z,
      x: 280 + (px - minX - szer / 2) * skala,
      y: 198 + (py - minY - wys / 2) * skala,
      akcent: kwas ? (i === 0 ? limonka : turkus) : (i === 0 ? turkus : limonka),
      wyrozniony: pokaz && (kwas ? symbol === "C" : i === 0 || przyN.includes(i)),
    };
  });
  // Głębokość środka wiązania decyduje o kolejności rysowania.
  const polaczenia = model.wiazania.flatMap(({ a, b, rzad }) => {
    const p = atomy[a]!, q = atomy[b]!;
    const dx = q.x - p.x, dy = q.y - p.y;
    const len = Math.hypot(dx, dy);
    if (len < 0.001) return [];
    const ux = dx / len, uy = dy / len;
    const od = plaski || p.z < q.z ? p.r : Math.min(p.r * 0.6, len / 3);
    const doKreski = plaski || q.z < p.z ? q.r : Math.min(q.r * 0.6, len / 3);
    const akcent = pokaz && !kwas && a === 0 && q.symbol === "C";
    const stroke = akcent ? limonka : kwas && [1, 2, 3].includes(b) ? "#ff94a6" : "#abbcd6";
    const szerokosc = plaski ? 4 : rzad === 2 ? 6 : 10;
    if (len <= od + doKreski) return [];
    return (rzad === 2 ? [-6, 6] : [0]).map((przesuniecie) => ({
      z: (p.z + q.z) / 2 - 0.001,
      rysunek: (
        <g key={`w-${b}-${przesuniecie}`} transform={`translate(${p.x - uy * przesuniecie} ${p.y + ux * przesuniecie}) rotate(${Math.atan2(dy, dx) * 180 / Math.PI})`}>
          <path d={`M${od} 0 H${len - doKreski}`} stroke={stroke} strokeWidth={szerokosc} strokeLinecap="round" />
          {!plaski && <path d={`M${od} -2 H${len - doKreski}`} stroke="#fff" strokeOpacity=".38" strokeWidth="2" />}
        </g>
      ),
    }));
  });
  const kulki = atomy.map(({ i, x, y, z, symbol, r, akcent, wyrozniony }) => {
    const numer = kwas && wyrozniony ? wegle.indexOf(i) + 1 : null;
    const klikalny = kwas ? symbol === "C" : i === 0;
    return {
      z,
      rysunek: (
        <g key={i} transform={`translate(${x} ${y})`}
          style={{ cursor: klikalny ? "pointer" : undefined }}
          onClick={klikalny ? () => { if (plaski || !chwyt.current?.ruch) wybierz(); } : undefined}>
          {wyrozniony && <circle r={r + 5} stroke={akcent} strokeWidth="2.8" fill={akcent} fillOpacity=".12" />}
          <circle r={r} fill={plaski ? "#101328" : `url(#${uid}-${symbol})`}
            stroke={wyrozniony ? akcent : kolor[symbol][0]} strokeOpacity={plaski ? 0.28 : 0.74} />
          <text y=".34em" fontSize={symbol === "H" ? Math.min(19, r * 1.3) : Math.min(25, r)} fontWeight="750" pointerEvents="none"
            fill={plaski ? (wyrozniony ? akcent : symbol === "O" ? "#ff8190" : "#fff")
              : symbol === "H" || symbol === "N" ? "#0b162b" : "#fff"}>{numer ?? symbol}</text>
        </g>
      ),
    };
  });
  return (
    <g tabIndex={plaski ? undefined : 0} role="group"
      aria-label={plaski ? "Wzór strukturalny" : "Obrót modelu przeciągnięciem lub strzałkami. Enter zmienia wyróżnienie. Home przywraca widok."}
      style={{ touchAction: plaski ? "auto" : "none", cursor: plaski ? "default" : "grab", userSelect: "none" }}
      onKeyDown={e => {
        if (e.key === "Enter" || e.key === " ") { e.preventDefault(); wybierz(); }
        if (e.key === "Home") {
          e.preventDefault();
          obroc({ pion: 0, poziom: 0 });
        }
        if (!plaski && e.key.startsWith("Arrow")) {
          e.preventDefault();
          obroc({ pion: katy.pion + (e.key === "ArrowUp" ? 0.2 : e.key === "ArrowDown" ? -0.2 : 0),
            poziom: katy.poziom + (e.key === "ArrowRight" ? 0.2 : e.key === "ArrowLeft" ? -0.2 : 0) });
        }
      }}
      onPointerDown={plaski ? undefined : e => {
        if (!e.isPrimary) return;
        (e.target as Element).setPointerCapture(e.pointerId);
        chwyt.current = { x: e.clientX, y: e.clientY, id: e.pointerId, ruch: false };
      }}
      onPointerMove={plaski ? undefined : przesun}
      onLostPointerCapture={() => { if (chwyt.current) chwyt.current.id = -1; }}>
      <defs>
        {Object.entries(kolor).map(([symbol, barwy]) => (
          <radialGradient key={symbol} id={`${uid}-${symbol}`} cx=".32" cy=".23" r=".8">
            <stop stopColor={barwy[0]} /><stop offset=".5" stopColor={barwy[1]} /><stop offset="1" stopColor={barwy[2]} />
          </radialGradient>
        ))}
      </defs>
      <rect x="6" y="64" width="548" height="264" fill="transparent" />
      {[...polaczenia, ...kulki].sort((a, b) => a.z - b.z).map(el => el.rysunek)}
    </g>
  );
}
