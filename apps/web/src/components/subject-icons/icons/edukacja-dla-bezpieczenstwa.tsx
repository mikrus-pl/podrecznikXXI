import "./edukacja-dla-bezpieczenstwa.css";

/** Edukacja dla bezpieczeństwa: serce i linia tętna – tętno rysuje się, a serce kurczy się przy każdym uderzeniu. */
export default function EdukacjaDlaBezpieczenstwa() {
  return (
    <>
      <g className="si-edukacja-dla-bezpieczenstwa-serce">
        <path
          className="si-soft"
          d="M24 40C15 33 6 27 6 18.5 6 13.5 9.8 9 15 9c4 0 7 2.3 9 5.5C26 11.3 29 9 33 9c5.2 0 9 4.5 9 9.5C42 27 33 33 24 40z"
        />
        <path d="M24 40C15 33 6 27 6 18.5 6 13.5 9.8 9 15 9c4 0 7 2.3 9 5.5C26 11.3 29 9 33 9c5.2 0 9 4.5 9 9.5C42 27 33 33 24 40z" />
      </g>
      <path className="si-edukacja-dla-bezpieczenstwa-tetno" pathLength={1} d="M5 25h11.5l2.5-6 4 12 3-9 2 3h13" />
      <circle className="si-fill si-edukacja-dla-bezpieczenstwa-kropka" cx="41.5" cy="25" r="2.3" />
    </>
  );
}
