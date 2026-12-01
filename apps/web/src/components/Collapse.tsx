import { useEffect, useState, type CSSProperties, type ReactNode } from "react";

/**
 * Miękko rozwijana treść (akordeon, „pokaż rozwiązanie”): wysokość przechodzi od zera do naturalnej
 * dzięki siatce 0fr → 1fr, bez mierzenia w JS. Treść powstaje przy pierwszym otwarciu i potem zostaje w drzewie,
 * żeby zamykanie też miało co animować; zamknięta jest niewidoczna dla klawiatury i czytników (`inert`).
 */
export function Collapse({
  open,
  children,
  className,
  gap,
}: {
  open: boolean;
  children: ReactNode;
  className?: string;
  /** odstęp (px), który rodzic-flex wstawia między elementy: zwinięty blok go znosi, a rozwinięty odtwarza nad treścią */
  gap?: number;
}) {
  const [mounted, setMounted] = useState(open);
  // `shown` idzie klatkę za `open`: najpierw rysujemy treść zwiniętą, dopiero potem ją rozwijamy
  const [shown, setShown] = useState(open);
  // po rozwinięciu zdejmujemy przycinanie, żeby nie obcinało cieni, obwódek fokusu i dymków
  const [settled, setSettled] = useState(open);
  if (open && !mounted) setMounted(true);

  useEffect(() => {
    if (!open) {
      setSettled(false);
      setShown(false);
      return;
    }
    const id = requestAnimationFrame(() => setShown(true));
    // zapas na wypadek braku zdarzenia końca przejścia (np. przy wyłączonych animacjach)
    const done = window.setTimeout(() => setSettled(true), 460);
    return () => {
      cancelAnimationFrame(id);
      window.clearTimeout(done);
    };
  }, [open]);

  return (
    <div
      className={`collapse${shown ? " is-open" : ""}${settled && shown ? " is-settled" : ""}${className ? ` ${className}` : ""}`}
      inert={!open}
      style={gap ? ({ "--collapse-gap": `${gap}px` } as CSSProperties) : undefined}
      onTransitionEnd={(e) => {
        if (e.target === e.currentTarget && e.propertyName === "grid-template-rows" && open) setSettled(true);
      }}
    >
      <div className="collapse-inner">
        <div className="collapse-body">{mounted ? children : null}</div>
      </div>
    </div>
  );
}

/** Rozwijany blok z nagłówkiem-przyciskiem – zamiast `<details>`, które otwiera się skokiem. */
export function Disclosure({
  summary,
  children,
  className,
  defaultOpen = false,
}: {
  summary: ReactNode;
  children: ReactNode;
  className?: string;
  defaultOpen?: boolean;
}) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className={`disclosure${open ? " is-open" : ""}${className ? ` ${className}` : ""}`}>
      <button type="button" className="disclosure-summary" aria-expanded={open} onClick={() => setOpen((o) => !o)}>
        <span className="disclosure-caret" aria-hidden="true" />
        <span>{summary}</span>
      </button>
      <Collapse open={open}>{children}</Collapse>
    </div>
  );
}
