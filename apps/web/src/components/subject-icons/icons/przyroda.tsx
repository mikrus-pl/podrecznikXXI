import "./przyroda.css";

/** Przyroda: liść z nerwami i lupa – lupa powoli wędruje wzdłuż nerwu głównego tam i z powrotem („świat pod lupą”). */
export default function Przyroda() {
  return (
    <>
      <path className="si-soft" d="M10 38C8 22 20 10 38 10 38 26 26 40 10 38z" />
      <path d="M10 38C8 22 20 10 38 10 38 26 26 40 10 38z" />
      <path d="M7 41l26-26" />
      <path className="si-dim" d="M17 31l-3.5-6.5M24 24l-4-7M17 31l6.5 3M24 24l6.5 3" />
      <g className="si-przyroda-lupa">
        <circle className="si-soft" cx="23" cy="23" r="6.5" />
        <circle cx="23" cy="23" r="6.5" />
        <path className="si-fill" d="M26.8 29.6l2.8-2.8 6.8 6.8a2 2 0 0 1-2.8 2.8z" />
      </g>
    </>
  );
}
