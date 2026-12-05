import { MANIFEST } from "../content/manifest";
import "./ManifestAuthor.css";

/**
 * Podpis pod manifestem: zdjęcie i nazwisko autora. Portal nie jest anonimowy – ktoś konkretny czyta lekcje
 * jedna po drugiej i bierze za nie odpowiedzialność. Używany na stronie głównej i na stronie „Manifest”.
 */
export function ManifestAuthor() {
  const a = MANIFEST.author;
  return (
    <figure id="autor" className="author">
      <img className="author-photo" src={a.photo} alt={`${a.name}, ${a.role}`} width={120} height={120} loading="lazy" decoding="async" />
      <figcaption className="author-body">
        <p className="author-eyebrow mono">{a.eyebrow}</p>
        <h3 className="author-heading">{a.heading}</h3>
        <p className="author-text">{a.text}</p>
        <p className="author-sign">
          <span className="author-name">{a.name}</span>
          <span className="author-role mono">{a.role}</span>
        </p>
      </figcaption>
    </figure>
  );
}
