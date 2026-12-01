import { useId } from "react";
import "./edukacja-obywatelska.css";

/** Edukacja obywatelska: urna wyborcza – karta z krzyżykiem wpada do szczeliny, po chwili nad urną jest następna. */
export default function EdukacjaObywatelska() {
  const clip = useId();
  return (
    <>
      <clipPath id={clip}>
        <rect x="0" y="0" width="48" height="21.5" />
      </clipPath>
      <path className="si-soft" d="M9 22v18a2 2 0 0 0 2 2h26a2 2 0 0 0 2-2V22z" />
      <path d="M9 22v18a2 2 0 0 0 2 2h26a2 2 0 0 0 2-2V22M6 22h36" />
      <path className="si-dim" d="M18 32h12" />
      <g clipPath={`url(#${clip})`}>
        <g className="si-edukacja-obywatelska-karta">
          <rect className="si-fill" x="17" y="5" width="14" height="14" rx="1.5" />
          <path className="si-on" d="M21 9l6 6M27 9l-6 6" />
        </g>
      </g>
      <rect className="si-fill" x="16" y="20.5" width="16" height="3" rx="1.5" />
    </>
  );
}
