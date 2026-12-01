import "./fizyka.css";

/** Fizyka: wahadło – kulka na nici kołysze się pod belką, kropki pokazują jej tor. */
export default function Fizyka() {
  return (
    <>
      <path d="M13 7h22" />
      <path className="si-dim si-fizyka-tor" d="M9.6 30.9A28 28 0 0 0 38.4 30.9" />
      <g className="si-fizyka-wahadlo">
        <path d="M24 7v23" />
        <circle className="si-fill" cx="24" cy="35" r="5" />
      </g>
      <circle className="si-fill" cx="24" cy="7" r="1.8" />
    </>
  );
}
