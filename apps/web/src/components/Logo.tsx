import { useEffect, useState, type CSSProperties } from "react";
import { Link } from "react-router";

/**
 * Znak „XXI” jako mały gwiazdozbiór: gwiazdy (końce kresek) połączone liniami – ten sam język co scena otwarcia,
 * w której punkty światła układają się w rysunki. Przy wejściu na stronę znak rysuje się sam: najpierw zapalają się
 * gwiazdy, potem łączą je linie. Po najechaniu albo wejściu klawiaturą przebiega po nim impuls.
 * Nic się nie unosi ani nie przekrzywia; przy „ogranicz ruch” znak jest po prostu narysowany.
 */

/**
 * Gwiazdy znaku w polu 40 × 40. Dwa „X” mają wspólne gwiazdy w miejscu styku – jak w prawdziwym gwiazdozbiorze,
 * gdzie jedna gwiazda łączy kilka linii.
 */
const P = {
  a: [7.8, 12],
  b: [17.2, 12],
  c: [26.6, 12],
  d: [7.8, 28],
  e: [17.2, 28],
  f: [26.6, 28],
  g: [32.2, 12],
  h: [32.2, 28],
} as const;
type Star = keyof typeof P;
/** Kreski liczby XXI, każda rysowana z góry na dół (kolejność = kolejność rysowania). */
const LINES: [Star, Star][] = [
  ["a", "e"],
  ["b", "d"],
  ["b", "f"],
  ["c", "e"],
  ["g", "h"],
];
/** Gwiazda: kolejność zapalania przy wejściu i chwila (ms), w której dociera do niej impuls przy najechaniu. */
const STARS: [Star, number, number][] = [
  ["a", 0, 0],
  ["b", 1, 75],
  ["c", 2, 225],
  ["g", 3, 300],
  ["d", 4, 375],
  ["e", 5, 300],
  ["f", 6, 450],
  ["h", 7, 600],
];
/** Słabe gwiazdy tła – kafelek jest wycinkiem nieba. */
const SKY: [number, number, number][] = [
  [5.2, 6.2, 0.55],
  [34.6, 6.8, 0.6],
  [23.4, 34.6, 0.5],
  [11.6, 33.8, 0.45],
  [36, 21, 0.4],
];

export function Logo() {
  // rysowanie przy wejściu gra raz; potem klasa znika, żeby zjechanie kursorem ze znaku nie odtwarzało go od nowa
  const [intro, setIntro] = useState(true);
  useEffect(() => {
    const t = window.setTimeout(() => setIntro(false), 1900);
    return () => window.clearTimeout(t);
  }, []);

  return (
    <Link to="/" className="logo" aria-label="Podręcznik XXI – strona główna" data-tip="Strona główna">
      <span className={`logo-mark${intro ? " is-intro" : ""}`} aria-hidden="true">
        <svg viewBox="0 0 40 40" focusable="false">
          {SKY.map(([x, y, r], i) => (
            <circle key={i} className="logo-dust" cx={x} cy={y} r={r} />
          ))}
          {LINES.map(([from, to], i) => (
            <line key={i} className="logo-line" x1={P[from][0]} y1={P[from][1]} x2={P[to][0]} y2={P[to][1]} pathLength={1} style={{ "--i": i } as CSSProperties} />
          ))}
          {STARS.map(([id, order, at]) => (
            <circle key={id} className="logo-star" cx={P[id][0]} cy={P[id][1]} r={1.85} style={{ "--o": order, "--at": `${at}ms` } as CSSProperties} />
          ))}
        </svg>
      </span>
      <span className="logo-word">
        Podręcznik<span className="gradient-text">XXI</span>
      </span>
    </Link>
  );
}
