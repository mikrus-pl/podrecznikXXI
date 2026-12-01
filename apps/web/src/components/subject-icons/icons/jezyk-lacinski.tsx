import "./jezyk-lacinski.css";

/** Łacina: wieniec laurowy – dwie gałązki otwarte u góry; liście kolejno rozjaśniają się od dołu ku górze. */
function Galazka() {
  return (
    <>
      <path d="M21.74 36.80A13 13 0 0 1 14.34 15.30" />
      <g transform="translate(19.13 36.05) rotate(162)">
        <path className="si-fill si-jezyk-lacinski-l0" d="M0 0q4-4.4 8 0-4 4.4-8 0z" />
      </g>
      <g transform="translate(14.34 32.70) rotate(188)">
        <path className="si-fill si-jezyk-lacinski-l1" d="M0 0q4-4.4 8 0-4 4.4-8 0z" />
      </g>
      <g transform="translate(11.50 27.58) rotate(214)">
        <path className="si-fill si-jezyk-lacinski-l2" d="M0 0q4-4.4 8 0-4 4.4-8 0z" />
      </g>
      <g transform="translate(11.20 21.74) rotate(240)">
        <path className="si-fill si-jezyk-lacinski-l3" d="M0 0q4-4.4 8 0-4 4.4-8 0z" />
      </g>
      <g transform="translate(13.48 16.36) rotate(266)">
        <path className="si-fill si-jezyk-lacinski-l4" d="M0 0q4-4.4 8 0-4 4.4-8 0z" />
      </g>
    </>
  );
}

export default function JezykLacinski() {
  return (
    <>
      <Galazka />
      {/* prawa gałązka to lustrzane odbicie lewej względem pionu x = 24 */}
      <g transform="translate(48 0) scale(-1 1)">
        <Galazka />
      </g>
      <circle className="si-fill" cx="24" cy="37.6" r="2" />
    </>
  );
}
