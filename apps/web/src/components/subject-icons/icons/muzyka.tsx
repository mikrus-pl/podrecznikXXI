import "./muzyka.css";

/** Muzyka: na pięciolinii para ósemek połączonych belką i ćwierćnuta – unoszą się na zmianę jak melodia. */
export default function Muzyka() {
  return (
    <>
      <path className="si-dim" d="M5 17h38M5 25h38M5 33h38" />
      <g className="si-muzyka-osemki">
        <ellipse className="si-fill" cx="11.5" cy="35" rx="4.2" ry="3" transform="rotate(-20 11.5 35)" />
        <ellipse className="si-fill" cx="24" cy="31" rx="4.2" ry="3" transform="rotate(-20 24 31)" />
        <path d="M15.2 33.6V13M27.7 29.6V10" />
        <path className="si-fill" d="M14.2 11.6l14.5-3.6v4.4l-14.5 3.6z" />
      </g>
      <g className="si-muzyka-cwiercnuta">
        <ellipse className="si-fill" cx="36" cy="37" rx="4.2" ry="3" transform="rotate(-20 36 37)" />
        <path d="M39.7 35.6V15" />
      </g>
    </>
  );
}
