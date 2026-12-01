import "./biznes-i-zarzadzanie.css";

/** Biznes i zarządzanie: trzy rosnące słupki i strzałka trendu w górę – słupki rosną po kolei, potem rysuje się strzałka. */
export default function BiznesIZarzadzanie() {
  return (
    <>
      <g className="si-biznes-i-zarzadzanie-slupek si-biznes-i-zarzadzanie-s1">
        <rect className="si-soft" x="10" y="33" width="6" height="8" />
        <path d="M10 41v-7a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v7" />
      </g>
      <g className="si-biznes-i-zarzadzanie-slupek si-biznes-i-zarzadzanie-s2">
        <rect className="si-soft" x="20" y="27" width="6" height="14" />
        <path d="M20 41V28a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v13" />
      </g>
      <g className="si-biznes-i-zarzadzanie-slupek si-biznes-i-zarzadzanie-s3">
        <rect className="si-soft" x="30" y="20" width="6" height="21" />
        <path d="M30 41V21a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v20" />
      </g>
      <path d="M6 41h36" />
      <path className="si-biznes-i-zarzadzanie-trend" pathLength={1} d="M7 27l9-7 6 3 12.2-10.6" />
      <path className="si-fill si-biznes-i-zarzadzanie-grot" d="M38.5 8.5l-2.2 6.5-4.6-5.2z" />
    </>
  );
}
