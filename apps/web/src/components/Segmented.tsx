import { useEffect, useLayoutEffect, useRef, type HTMLAttributes } from "react";

const ACTIVE = ':scope > :is([aria-pressed="true"], [aria-selected="true"], [aria-current="page"])';

/**
 * Przełącznik segmentowy z „suwakiem”: podświetlenie miękko przesuwa się do wybranej opcji zamiast przeskakiwać.
 * Dzieci zostają zwykłymi przyciskami albo odsyłaczami z `aria-pressed` / `aria-selected` / `aria-current`;
 * komponent tylko mierzy wybrany element i podaje jego położenie stylom (zmienne `--thumb-*`).
 * Domyślna klasa to `segmented`; inny wygląd (np. przełącznik motywu) – przez `className`.
 */
export function Segmented({ className = "segmented", children, ...rest }: HTMLAttributes<HTMLDivElement>) {
  const ref = useRef<HTMLDivElement>(null);

  const sync = () => {
    const el = ref.current;
    if (!el) return;
    const on = el.querySelector<HTMLElement>(ACTIVE);
    if (!on) {
      el.style.setProperty("--thumb-on", "0");
      return;
    }
    el.style.setProperty("--thumb-x", `${on.offsetLeft}px`);
    el.style.setProperty("--thumb-y", `${on.offsetTop}px`);
    el.style.setProperty("--thumb-w", `${on.offsetWidth}px`);
    el.style.setProperty("--thumb-h", `${on.offsetHeight}px`);
    el.style.setProperty("--thumb-on", "1");
  };

  // po każdym renderze: wybór mógł się zmienić (to tani odczyt jednego elementu)
  useLayoutEffect(sync);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    // pierwsze ustawienie bez animacji; kolejne zmiany już płynnie
    const id = requestAnimationFrame(() => el.setAttribute("data-ready", ""));
    const ro = new ResizeObserver(sync);
    ro.observe(el);
    for (const child of el.children) ro.observe(child);
    return () => {
      cancelAnimationFrame(id);
      ro.disconnect();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div ref={ref} className={className} data-thumb="" {...rest}>
      {children}
    </div>
  );
}
