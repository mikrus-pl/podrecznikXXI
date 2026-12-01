import "./astronomia.css";

/**
 * Astronomia: planeta z pochylonym pierścieniem, księżyc i dwie gwiazdki. Księżyc obiega planetę po spłaszczonej
 * orbicie: dwa zagnieżdżone przesunięcia (x i y, przesunięte o ćwierć okresu, krzywa sinusoidalna) dają elipsę,
 * a kółko księżyca się nie spłaszcza. Gwiazdki migoczą na zmianę.
 */
export default function Astronomia() {
  return (
    <>
      <path className="si-fill si-astronomia-g1" d="M10 7l1 3 3 1-3 1-1 3-1-3-3-1 3-1z" />
      <path className="si-fill si-astronomia-g2" d="M37 6l.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8z" />
      <g transform="translate(24 25) rotate(-20)">
        {/* tylna część pierścienia – tylko poza tarczą planety */}
        <path d="M-12.5 0A12.5 3.8 0 0 1-7.39-3.07M7.39-3.07A12.5 3.8 0 0 1 12.5 0" />
        <circle className="si-soft" r="8" />
        <circle r="8" />
        <path d="M12.5 0A12.5 3.8 0 0 1-12.5 0" />
        <g className="si-astronomia-x">
          <g className="si-astronomia-y">
            <circle className="si-fill" r="2.3" />
          </g>
        </g>
      </g>
    </>
  );
}
