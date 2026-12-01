import "./informatyka.css";

/**
 * Informatyka: schemat blokowy algorytmu – start, warunek (romb) i dwie gałęzie. Żeton (pełna kropka) przechodzi
 * od startu przez warunek do lewej gałęzi, a w następnym przebiegu – do prawej.
 */
export default function Informatyka() {
  return (
    <>
      <path className="si-dim" d="M24 13.5V18M18 24h-6v10M30 24h6v10" />
      <path className="si-soft" d="M24 18l6 6-6 6-6-6z" />
      <path d="M24 18l6 6-6 6-6-6z" />
      <circle cx="24" cy="10" r="3.8" />
      <rect x="6" y="34" width="12" height="8" rx="1.5" />
      <rect x="30" y="34" width="12" height="8" rx="1.5" />
      <circle className="si-fill si-informatyka-zeton" cx="24" cy="10" r="2" />
    </>
  );
}
