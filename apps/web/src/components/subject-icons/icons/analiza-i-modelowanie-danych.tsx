import "./analiza-i-modelowanie-danych.css";

/**
 * Analiza i modelowanie danych: wykres punktowy z prostą dopasowania – prosta „szuka” najlepszego położenia,
 * obracając się wokół środka chmury punktów, i wraca do dopasowania.
 */
// punkty rozrzucone wokół trendu (nie na samej prostej) – widać, że prosta jest przybliżeniem
const PUNKTY: [number, number][] = [
  [13, 31.5],
  [17.5, 34],
  [21, 25],
  [26, 27],
  [29.5, 17],
  [34, 20],
  [38.5, 10.5],
];

export default function AnalizaDanych() {
  return (
    <>
      <path className="si-dim" d="M8 6v34h34" />
      <path className="si-analiza-prosta" d="M11.5 36L39.5 12" />
      {PUNKTY.map(([x, y]) => (
        <circle key={x} className="si-fill" cx={x} cy={y} r="2" />
      ))}
    </>
  );
}
