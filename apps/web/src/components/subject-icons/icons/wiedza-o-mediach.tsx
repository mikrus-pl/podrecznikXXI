import "./wiedza-o-mediach.css";

/** Wiedza o mediach: strona artykułu – zakreślacz podkreśla nagłówek, potem w rogu pojawia się znak „sprawdzone”. */
export default function WiedzaOMediach() {
  return (
    <>
      <rect x="8" y="5" width="28" height="37" rx="3" />
      <rect className="si-fill si-dim si-wiedza-o-mediach-zakreslacz" x="11.5" y="8.5" width="18" height="6" rx="1.5" />
      <path d="M13 11.5h14" />
      <rect className="si-soft" x="13" y="18" width="18" height="7.5" rx="1" />
      <path className="si-dim" d="M13 30h18M13 34h14M13 38h9" />
      <g className="si-wiedza-o-mediach-znak">
        <circle className="si-fill" cx="36" cy="37.5" r="6.5" />
        <path className="si-on" d="M33 37.6l2.1 2.2 4-4.4" />
      </g>
    </>
  );
}
