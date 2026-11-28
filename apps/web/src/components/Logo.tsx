import { Link } from "react-router";

export function Logo() {
  return (
    <Link to="/" className="logo" aria-label="Podręcznik XXI – strona główna">
      <span className="logo-mark">
        <span>XXI</span>
      </span>
      <span>
        Podręcznik<span className="gradient-text">XXI</span>
      </span>
    </Link>
  );
}
