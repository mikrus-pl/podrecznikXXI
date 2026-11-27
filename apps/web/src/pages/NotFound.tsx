import { Link } from "react-router";
import { useDocumentTitle } from "../lib/hooks";

export function NotFoundPage() {
  useDocumentTitle("404");
  return (
    <div className="page" style={{ padding: "12vh 0", textAlign: "center" }}>
      <p className="eyebrow">błąd 404 · zgubiona orbita</p>
      <h1 style={{ fontSize: "clamp(90px, 18vw, 220px)", letterSpacing: "-0.06em" }} className="gradient-text">
        404
      </h1>
      <p className="muted" style={{ margin: "10px auto 28px", maxWidth: 420 }}>
        Tej strony nie ma w żadnej podstawie programowej. Wracamy do bazy?
      </p>
      <Link to="/" className="btn btn-primary">
        Na start <span className="arrow">→</span>
      </Link>
    </div>
  );
}
