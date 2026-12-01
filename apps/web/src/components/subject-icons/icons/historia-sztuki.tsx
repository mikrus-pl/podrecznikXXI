import { useId } from "react";
import "./historia-sztuki.css";

/** Historia sztuki: obraz w podwójnej ramie – pejzaż z dwoma wzgórzami, nad którymi słońce wędruje łukiem. */
export default function HistoriaSztuki() {
  const clip = useId();
  return (
    <>
      <clipPath id={clip}>
        <rect x="10" y="13" width="28" height="22" />
      </clipPath>
      <g clipPath={`url(#${clip})`}>
        <g className="si-historia-sztuki-slonce">
          <circle className="si-fill" cx="24" cy="19" r="2.8" />
        </g>
        <path className="si-soft" d="M10 35v-6.5c4.5-4 9.5-4 15.5 1.5l5 5z" />
        <path className="si-soft" d="M18 35c4.5-6 10.5-8 20-4.5V35z" />
      </g>
      <rect x="6" y="9" width="36" height="30" rx="1.5" />
      <rect className="si-thin" x="10" y="13" width="28" height="22" />
    </>
  );
}
