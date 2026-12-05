import type { ReactNode } from "react";
import { MANIFEST } from "../content/manifest";
import "./ManifestAuthor.css";

const SOCIAL_ICONS: Record<"linkedin" | "facebook", ReactNode> = {
  linkedin: (
    <svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor" aria-hidden="true">
      <path d="M6.94 8.5a1.56 1.56 0 1 1 0-3.12 1.56 1.56 0 0 1 0 3.12ZM5.5 9.8h2.88V19H5.5V9.8Zm4.66 0h2.76v1.26h.04c.38-.73 1.32-1.5 2.72-1.5 2.91 0 3.45 1.92 3.45 4.41V19h-2.88v-4.46c0-1.06-.02-2.43-1.48-2.43-1.48 0-1.71 1.16-1.71 2.35V19h-2.9V9.8Z" />
    </svg>
  ),
  facebook: (
    <svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor" aria-hidden="true">
      <path d="M13.68 20v-7.28h2.44l.37-2.84h-2.81V8.07c0-.82.23-1.38 1.4-1.38h1.5V4.15c-.26-.04-1.15-.11-2.19-.11-2.17 0-3.66 1.33-3.66 3.76v2.08H8.28v2.84h2.45V20h2.95Z" />
    </svg>
  ),
};

/**
 * Podpis pod manifestem: zdjęcie, nazwisko autora i linki do profili. Portal nie jest anonimowy – ktoś konkretny
 * czyta lekcje jedna po drugiej i bierze za nie odpowiedzialność. Używany na stronie głównej i na stronie „Manifest”.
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
        <div className="author-foot">
          <p className="author-sign">
            <span className="author-name">{a.name}</span>
            <span className="author-role mono">{a.role}</span>
          </p>
          <div className="author-links" aria-label="Profile autora">
            {a.links.map((item) => (
              <a
                key={item.id}
                className="author-link"
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${item.label} – ${a.name} (otwiera w nowej karcie)`}
              >
                <span className="author-link-ico">{SOCIAL_ICONS[item.id]}</span>
                <span>{item.label}</span>
                <span className="author-link-ext" aria-hidden="true">
                  ↗
                </span>
              </a>
            ))}
          </div>
        </div>
      </figcaption>
    </figure>
  );
}
