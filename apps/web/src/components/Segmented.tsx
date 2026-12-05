import { useCallback, useEffect, useLayoutEffect, useRef, type HTMLAttributes } from "react";

const ACTIVE = ':scope > :is([aria-pressed="true"], [aria-selected="true"], [aria-current="page"])';

/**
 * Przełącznik segmentowy z „suwakiem”: podświetlenie miękko przesuwa się do wybranej opcji zamiast przeskakiwać.
 * Dzieci zostają zwykłymi przyciskami albo odsyłaczami z `aria-pressed` / `aria-selected` / `aria-current`;
 * komponent mierzy wybrany element z dokładnością podpikselową i pilnuje przeliczenia po załadowaniu fontów.
 * Dopóki suwak nie zmierzy poprawnej szerokości, atrybut `data-thumb` nie jest ustawiany na „on”, więc aktywna
 * opcja zawsze zachowuje swoje tło zastępcze (zero ryzyka niewidocznego tekstu).
 */
export function Segmented({ className = "segmented", children, ...rest }: HTMLAttributes<HTMLDivElement>) {
  const ref = useRef<HTMLDivElement>(null);

  const sync = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    const on = el.querySelector<HTMLElement>(ACTIVE);
    if (!on) {
      el.style.setProperty("--thumb-on", "0");
      el.dataset.thumb = "off";
      return;
    }
    const er = el.getBoundingClientRect();
    const or = on.getBoundingClientRect();
    if (or.width <= 0 || or.height <= 0) {
      el.style.setProperty("--thumb-on", "0");
      el.dataset.thumb = "off";
      return;
    }
    const x = or.left - er.left - el.clientLeft;
    const y = or.top - er.top - el.clientTop;
    el.style.setProperty("--thumb-x", `${x}px`);
    el.style.setProperty("--thumb-y", `${y}px`);
    el.style.setProperty("--thumb-w", `${or.width}px`);
    el.style.setProperty("--thumb-h", `${or.height}px`);
    el.style.setProperty("--thumb-on", "1");
    el.dataset.thumb = "on";
  }, []);

  // po każdym renderze: wybór albo etykieta przycisku mogły się zmienić
  useLayoutEffect(() => {
    sync();
  });

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let alive = true;
    const run = () => {
      if (alive) sync();
    };
    const id = requestAnimationFrame(() => {
      run();
      if (alive) el.setAttribute("data-ready", "");
    });
    const ro = new ResizeObserver(run);
    const observeAll = () => {
      ro.disconnect();
      ro.observe(el);
      for (const child of el.children) ro.observe(child);
    };
    observeAll();
    const mo = new MutationObserver(() => {
      observeAll();
      run();
    });
    mo.observe(el, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ["aria-pressed", "aria-selected", "aria-current"] });
    void document.fonts?.ready.then(run);
    return () => {
      alive = false;
      cancelAnimationFrame(id);
      ro.disconnect();
      mo.disconnect();
    };
  }, [sync]);

  return (
    <div ref={ref} className={className} data-thumb="off" {...rest}>
      {children}
    </div>
  );
}
