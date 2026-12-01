import "./wstep-do-rozumowan-matematycznych.css";

/**
 * Wstęp do rozumowań matematycznych: diagram Venna – część wspólna jest zawsze wypełniona, a na zmianę
 * rozświetla się cały zbiór A (lewy) i cały zbiór B (prawy); A ∩ B wraca do roli głównej między nimi.
 */
export default function WstepDoRozumowan() {
  return (
    <>
      <circle className="si-soft" cx="18" cy="24" r="11" />
      <circle className="si-soft" cx="30" cy="24" r="11" />
      <circle className="si-fill si-venn-a" cx="18" cy="24" r="11" />
      <circle className="si-fill si-venn-b" cx="30" cy="24" r="11" />
      <path className="si-fill" d="M24 14.78A11 11 0 0 1 24 33.22 11 11 0 0 1 24 14.78z" />
      <circle cx="18" cy="24" r="11" />
      <circle cx="30" cy="24" r="11" />
      {/* granica części wspólnej widoczna na pełnym wypełnieniu zbioru */}
      <path className="si-on si-thin si-venn-a" d="M24 33.22A11 11 0 0 1 24 14.78" />
      <path className="si-on si-thin si-venn-b" d="M24 14.78A11 11 0 0 1 24 33.22" />
    </>
  );
}
