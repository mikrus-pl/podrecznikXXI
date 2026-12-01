import "./etyka.css";

/** Etyka: waga szalkowa – belka przechyla się w jedną i drugą stronę, potem wraca do równowagi; szalki wiszą poziomo. */
function Szalka({ x }: { x: number }) {
  return (
    <>
      <path className="si-thin" d={`M${x} 12l-5 14M${x} 12l5 14`} />
      <path className="si-soft" d={`M${x - 5.5} 26h11c0 3-2.5 5-5.5 5s-5.5-2-5.5-5z`} />
      <path d={`M${x - 5.5} 26h11c0 3-2.5 5-5.5 5s-5.5-2-5.5-5z`} />
    </>
  );
}

export default function Etyka() {
  return (
    <>
      <path d="M24 13v25M16 41h16" />
      <path d="M19 41c0-2.5 2.2-4 5-4s5 1.5 5 4" />
      <g className="si-etyka-belka">
        <path d="M11 12h26" />
        <g className="si-etyka-szalka si-etyka-szalka-l">
          <Szalka x={11} />
        </g>
        <g className="si-etyka-szalka si-etyka-szalka-p">
          <Szalka x={37} />
        </g>
      </g>
      <circle className="si-fill" cx="24" cy="12" r="2.6" />
    </>
  );
}
