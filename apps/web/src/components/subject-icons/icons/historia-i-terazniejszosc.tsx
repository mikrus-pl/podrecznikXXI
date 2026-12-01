import "./historia-i-terazniejszosc.css";

/**
 * Historia i teraźniejszość: oś czasu z trzema wydarzeniami z przeszłości i punktem „teraz” na końcu.
 * Wydarzenia rozjaśniają się kolejno od najdawniejszego, a gdy fala dojdzie do „teraz”, jego pierścień raz pulsuje.
 */
export default function HistoriaITerazniejszosc() {
  return (
    <>
      <path d="M5 26h27" />
      <g className="si-hit-wpis si-hit-1">
        <path d="M8 23V14h6" />
        <circle className="si-fill" cx="8" cy="26" r="2.2" />
      </g>
      <g className="si-hit-wpis si-hit-2">
        <path d="M17 29v9h6" />
        <circle className="si-fill" cx="17" cy="26" r="2.2" />
      </g>
      <g className="si-hit-wpis si-hit-3">
        <path d="M26 23V10h6" />
        <circle className="si-fill" cx="26" cy="26" r="2.2" />
      </g>
      <circle className="si-hit-fala" cx="37" cy="26" r="5" />
      <circle className="si-soft" cx="37" cy="26" r="5" />
      <circle cx="37" cy="26" r="5" />
      <circle className="si-fill" cx="37" cy="26" r="2.4" />
    </>
  );
}
