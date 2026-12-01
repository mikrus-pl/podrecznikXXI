import "./jezyk-polski.css";

/** Język polski: pióro wieczne pisze odręczną falistą linię – linia rośnie od lewej, a stalówka idzie razem z jej końcem. */
export default function JezykPolski() {
  return (
    <>
      <path className="si-dim" d="M6 41h20" />
      <path className="si-jezyk-polski-linia" pathLength={1} d="M6 35c1.5-4 3-4 4.5 0s3 4 4.5 0 3-4 4.5 0 3 4 4.5 0" />
      <g className="si-jezyk-polski-pioro">
        {/* pióro rysowane pionowo, stalówka w (0, 0), potem ustawione ukośnie z ostrzem na końcu linii */}
        <g transform="translate(24 35) rotate(35)">
          <rect className="si-soft" x="-3.5" y="-28" width="7" height="16.5" rx="2" />
          <rect x="-3.5" y="-28" width="7" height="16.5" rx="2" />
          <path className="si-fill" d="M0 0l-3.5-7v-3h7v3z" />
          <path className="si-on si-thin" d="M0-2.6v-4" />
        </g>
      </g>
    </>
  );
}
