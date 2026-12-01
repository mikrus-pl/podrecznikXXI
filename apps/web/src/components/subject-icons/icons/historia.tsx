import "./historia.css";

/**
 * Historia: klepsydra – piasek przesypuje się z górnej komory do dolnej, potem klepsydra obraca się o 180°.
 * Rysunek jest symetryczny góra–dół (pełna dolna komora po obrocie wygląda jak pełna górna), więc pętla domyka się bez skoku.
 */
export default function Historia() {
  return (
    <>
      <g className="si-historia-klepsydra">
        <path className="si-soft" d="M15 9c0 8 7 10 7 15s-7 7-7 15h18c0-8-7-10-7-15s7-7 7-15z" />
        <path className="si-fill si-historia-gora" d="M16 10.5h16c-.3 7-6.4 9.5-7.2 13.5h-1.6c-.8-4-6.9-6.5-7.2-13.5z" />
        <path className="si-fill si-historia-dol" d="M32 37.5h-16c.3-7 6.4-9.5 7.2-13.5h1.6c.8 4 6.9 6.5 7.2 13.5z" />
        <path d="M15 9c0 8 7 10 7 15s-7 7-7 15M33 9c0 8-7 10-7 15s7 7 7 15" />
        <path d="M11 7h26M11 41h26" />
      </g>
      <g className="si-historia-struga">
        <path className="si-thin si-historia-ziarna" d="M24 25v12" />
      </g>
    </>
  );
}
